const resolvePortfolioVideo = (() => {
  const driveToken = /^[A-Za-z0-9_-]+$/;

  function httpsUrl(value, base) {
    if (!value) return null;

    try {
      const url = new URL(value, base);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch {
      return null;
    }
  }

  function driveSource(value) {
    const input = typeof value === 'string' ? value.trim() : '';
    let fileId = input;
    let resourceKey = '';

    if (!driveToken.test(input)) {
      const share = httpsUrl(input);
      if (share?.host !== 'drive.google.com') return null;

      const filePath = share.pathname.match(/^\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]+)(?:\/(?:view|preview|edit))?\/?$/);
      const queryPath = /^\/(?:open|uc)\/?$/.test(share.pathname);
      fileId = filePath?.[1] || (queryPath && share.searchParams.get('id')) || '';
      resourceKey = share.searchParams.get('resourcekey') || '';
      if (!driveToken.test(fileId)) return null;
    }

    const preview = new URL(`https://drive.google.com/file/d/${fileId}/preview`);
    if (driveToken.test(resourceKey)) preview.searchParams.set('resourcekey', resourceKey);

    const external = new URL(preview);
    external.pathname = `/file/d/${fileId}/view`;
    return { kind: 'drive', url: preview.href, externalUrl: external.href };
  }

  function directSource(value) {
    const input = typeof value === 'string' ? value.trim() : '';
    if (!input || input.startsWith('//') || /[\\\r\n\t]/.test(input)) return null;
    if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(input) && !/^https:\/\//i.test(input)) return null;

    const url = httpsUrl(input, 'https://portfolio.invalid/');
    if (!url || !/\.(mp4|webm)$/i.test(url.pathname)) return null;

    return { kind: 'video', url: input };
  }

  function embedSource(value) {
    const url = httpsUrl(value);
    if (!url) return null;

    if (/^(?:(?:www|m)\.)?(?:youtube\.com|youtube-nocookie\.com|youtu\.be)$/.test(url.host)) {
      const path = url.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]+)\/?$/);
      const id = url.host.endsWith('youtu.be') ? url.pathname.slice(1) : path?.[1] || (url.pathname === '/watch' && url.searchParams.get('v'));
      if (!/^[A-Za-z0-9_-]{11}$/.test(id ?? '')) return null;

      const host = url.host.endsWith('youtube-nocookie.com') ? 'www.youtube-nocookie.com' : 'www.youtube.com';
      url.searchParams.delete('v');
      return { kind: 'embed', url: `https://${host}/embed/${id}${url.search}` };
    }

    if (url.host === 'player.vimeo.com' && /^\/video\/\d+\/?$/.test(url.pathname)) {
      return { kind: 'embed', url: url.href };
    }

    if (url.host === 'vimeo.com' || url.host === 'www.vimeo.com') {
      const match = url.pathname.match(/^\/(\d+)(?:\/([A-Za-z0-9_-]+))?\/?$/);
      if (!match) return null;
      const player = new URL(`https://player.vimeo.com/video/${match[1]}${url.search}`);
      if (match[2]) player.searchParams.set('h', match[2]);
      return { kind: 'embed', url: player.href };
    }

    return null;
  }

  return function resolvePortfolioVideo(project) {
    return driveSource(project?.driveUrl) || directSource(project?.videoUrl) || embedSource(project?.embedUrl);
  };
})();

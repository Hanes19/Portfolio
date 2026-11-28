// Paste a Google Drive file link in driveUrl. Viewer access follows the file’s Drive settings.
// For other sources, use videoUrl for MP4/WebM or embedUrl for YouTube/Vimeo.
// Set featured: true to add a clip to the featured picker. Set portrait: true for vertical clips.
const portfolioProjects = [
  {
    slug: "fleece-company-stick-animation",
    title: "The Fleece Company",
    type: "Stick animation",
    description: "A revised stick-animation test edit.",
    image: "assets/portfolio/fleece-company-stick-animation.jpg",
    imageAlt: "Illustrated factory smokestacks above a stick-figure character in bed",
    portrait: true,
    featured: true,
    driveUrl: "https://drive.google.com/file/d/1s1NsvwG0raXuBao1wUTEYsOcengekZ-b/view?usp=drivesdk"
  },
  {
    slug: "spicycubes-hook-1",
    title: "SpicyCubes — Hook 1",
    type: "Animated ads",
    description: "First opening hook in a three-cut animated ad series.",
    image: "assets/portfolio/spicycubes-hook-1.jpg",
    imageAlt: "An animated character in a warmly lit bathroom",
    portrait: true,
    featured: true,
    driveUrl: "https://drive.google.com/file/d/1LFCnQCnE8WCjo_kg6Vw66iMN-0dAoPO_/view?usp=drivesdk"
  },
  {
    slug: "ulta-influencer-ugc",
    title: "Ulta",
    type: "AI influencer UGC",
    image: "assets/portfolio/ulta-influencer-ugc.jpg",
    imageAlt: "A presenter leaning out of a car in a skincare video",
    portrait: true,
    featured: true,
    driveUrl: "https://drive.google.com/file/d/1tFKPkPY9nMjH-bZ1YI66kgnSMfX06rEr/view?usp=drivesdk"
  },
  {
    slug: "spicycubes-hook-2",
    title: "SpicyCubes — Hook 2",
    type: "Animated ads",
    description: "Second opening hook in the SpicyCubes ad series.",
    image: "assets/portfolio/spicycubes-hook-2.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1k6gNRLj9_HYLqDFYZFOFR0XeHff3GeAo/view?usp=drivesdk"
  },
  {
    slug: "spicycubes-hook-3",
    title: "SpicyCubes — Hook 3",
    type: "Animated ads",
    description: "Third opening hook in the SpicyCubes ad series.",
    image: "assets/portfolio/spicycubes-hook-3.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1HVj1p-qfnt5si-LZH0CWvLO8W7X2Mmvy/view?usp=drivesdk"
  },
  {
    slug: "enekdyne-vsl",
    title: "Enekdyne VSL — Rough cut",
    type: "AI VSL",
    description: "An AI video sales letter edit in progress.",
    image: "assets/portfolio/enekdyne-vsl.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1chRILyPG5iCUmzmp6ojyWJppcGznGILz/view?usp=drivesdk"
  },
  {
    slug: "trader-joes-influencer-ugc",
    title: "Trader Joe’s",
    type: "AI influencer UGC",
    image: "assets/portfolio/trader-joes-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1NV_pbujx3Sd2Moq5EE0woXyhVsZHu1RN/view?usp=drivesdk"
  },
  {
    slug: "target-influencer-ugc",
    title: "Target",
    type: "AI influencer UGC",
    image: "assets/portfolio/target-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1AgCnWfsEcvLy7sYTIjlqDeUCd42aDc75/view?usp=drivesdk"
  },
  {
    slug: "costco-influencer-ugc",
    title: "Costco",
    type: "AI influencer UGC",
    image: "assets/portfolio/costco-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1B6ON5vc_pnm-InZo4hMzSEIOE4JGba7F/view?usp=drivesdk"
  },
  {
    slug: "walmart-influencer-ugc",
    title: "Walmart",
    type: "AI influencer UGC",
    image: "assets/portfolio/walmart-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/13fFOeNU7_JnFMuaYnJxOOPnwva8u2Pxc/view?usp=drivesdk"
  },
  {
    slug: "macys-influencer-ugc",
    title: "Macy’s",
    type: "AI influencer UGC",
    image: "assets/portfolio/macys-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/15cUlPv4xuC4nwV4JwdIvMjmikLya62oN/view?usp=drivesdk"
  },
  {
    slug: "sephora-influencer-ugc",
    title: "Sephora",
    type: "AI influencer UGC",
    image: "assets/portfolio/sephora-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1ecAXre8VoRL9fZ3VLuzovzMyyp2IwOUy/view?usp=drivesdk"
  },
  {
    slug: "jiyu-influencer-ugc",
    title: "Jiyu",
    type: "AI influencer UGC",
    image: "assets/portfolio/jiyu-influencer-ugc.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1nxKbJTpXU_bV4cB2gbTPqYD_5hSemLpG/view?usp=drivesdk"
  },
  {
    slug: "organic-plant-protein",
    title: "Organic Plant Protein",
    type: "AI UGC",
    image: "assets/portfolio/organic-plant-protein.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1uxVpmCvYb-SQjoHa-eMBbJ11hZt9q9gk/view?usp=drivesdk"
  },
  {
    slug: "hellobloom",
    title: "HelloBloom",
    type: "AI UGC",
    image: "assets/portfolio/hellobloom.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1rAPxDL_KZ1bNE0gGIQmkYdbem4AyNWap/view?usp=drivesdk"
  },
  {
    slug: "the-ordinary",
    title: "The Ordinary",
    type: "AI UGC",
    image: "assets/portfolio/the-ordinary.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1saYQR_8-99SYMNSMIzSaePaUpetE0wef/view?usp=drivesdk"
  },
  {
    slug: "pistache",
    title: "Pistache",
    type: "AI UGC",
    image: "assets/portfolio/pistache.jpg",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/103aEK7JuxHMAimUmy84VfJlST75Kww7W/view?usp=drivesdk"
  }
];

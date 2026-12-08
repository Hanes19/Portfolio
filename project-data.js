// Paste a Google Drive file link in driveUrl. Viewer access follows the file’s Drive settings.
// For other sources, use videoUrl for MP4/WebM or embedUrl for YouTube/Vimeo.
// Set featured: true to add a clip to the featured picker. Set portrait: true for vertical clips.
// Set showInIndex: false to hide a clip from the project index.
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
    image: "https://drive.google.com/thumbnail?id=1k6gNRLj9_HYLqDFYZFOFR0XeHff3GeAo&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1k6gNRLj9_HYLqDFYZFOFR0XeHff3GeAo/view?usp=drivesdk"
  },
  {
    slug: "spicycubes-hook-3",
    title: "SpicyCubes — Hook 3",
    type: "Animated ads",
    description: "Third opening hook in the SpicyCubes ad series.",
    image: "https://drive.google.com/thumbnail?id=1HVj1p-qfnt5si-LZH0CWvLO8W7X2Mmvy&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1HVj1p-qfnt5si-LZH0CWvLO8W7X2Mmvy/view?usp=drivesdk"
  },
  {
    slug: "enekdyne-vsl",
    title: "Enekdyne VSL — Rough cut",
    type: "AI VSL",
    description: "An AI video sales letter edit in progress.",
    image: "https://drive.google.com/thumbnail?id=1chRILyPG5iCUmzmp6ojyWJppcGznGILz&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1chRILyPG5iCUmzmp6ojyWJppcGznGILz/view?usp=drivesdk"
  },
  {
    slug: "trader-joes-influencer-ugc",
    title: "Trader Joe’s",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=1NV_pbujx3Sd2Moq5EE0woXyhVsZHu1RN&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1NV_pbujx3Sd2Moq5EE0woXyhVsZHu1RN/view?usp=drivesdk"
  },
  {
    slug: "target-influencer-ugc",
    title: "Target",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=1AgCnWfsEcvLy7sYTIjlqDeUCd42aDc75&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1AgCnWfsEcvLy7sYTIjlqDeUCd42aDc75/view?usp=drivesdk"
  },
  {
    slug: "costco-influencer-ugc",
    showInIndex: false,
    title: "Costco",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=1B6ON5vc_pnm-InZo4hMzSEIOE4JGba7F&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1B6ON5vc_pnm-InZo4hMzSEIOE4JGba7F/view?usp=drivesdk"
  },
  {
    slug: "walmart-influencer-ugc",
    showInIndex: false,
    title: "Walmart",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=13fFOeNU7_JnFMuaYnJxOOPnwva8u2Pxc&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/13fFOeNU7_JnFMuaYnJxOOPnwva8u2Pxc/view?usp=drivesdk"
  },
  {
    slug: "macys-influencer-ugc",
    showInIndex: false,
    title: "Macy’s",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=15cUlPv4xuC4nwV4JwdIvMjmikLya62oN&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/15cUlPv4xuC4nwV4JwdIvMjmikLya62oN/view?usp=drivesdk"
  },
  {
    slug: "sephora-influencer-ugc",
    showInIndex: false,
    title: "Sephora",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=1ecAXre8VoRL9fZ3VLuzovzMyyp2IwOUy&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1ecAXre8VoRL9fZ3VLuzovzMyyp2IwOUy/view?usp=drivesdk"
  },
  {
    slug: "jiyu-influencer-ugc",
    showInIndex: false,
    title: "Jiyu",
    type: "AI influencer UGC",
    image: "https://drive.google.com/thumbnail?id=1nxKbJTpXU_bV4cB2gbTPqYD_5hSemLpG&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1nxKbJTpXU_bV4cB2gbTPqYD_5hSemLpG/view?usp=drivesdk"
  },
  {
    slug: "organic-plant-protein",
    title: "Organic Plant Protein",
    type: "AI UGC",
    image: "https://drive.google.com/thumbnail?id=1uxVpmCvYb-SQjoHa-eMBbJ11hZt9q9gk&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1uxVpmCvYb-SQjoHa-eMBbJ11hZt9q9gk/view?usp=drivesdk"
  },
  {
    slug: "hellobloom",
    title: "HelloBloom",
    type: "AI UGC",
    image: "https://drive.google.com/thumbnail?id=1rAPxDL_KZ1bNE0gGIQmkYdbem4AyNWap&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1rAPxDL_KZ1bNE0gGIQmkYdbem4AyNWap/view?usp=drivesdk"
  },
  {
    slug: "the-ordinary",
    title: "The Ordinary",
    type: "AI UGC",
    image: "https://drive.google.com/thumbnail?id=1saYQR_8-99SYMNSMIzSaePaUpetE0wef&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/1saYQR_8-99SYMNSMIzSaePaUpetE0wef/view?usp=drivesdk"
  },
  {
    slug: "pistache",
    title: "Pistache",
    type: "AI UGC",
    image: "https://drive.google.com/thumbnail?id=103aEK7JuxHMAimUmy84VfJlST75Kww7W&sz=w720",
    portrait: true,
    driveUrl: "https://drive.google.com/file/d/103aEK7JuxHMAimUmy84VfJlST75Kww7W/view?usp=drivesdk"
  }
];

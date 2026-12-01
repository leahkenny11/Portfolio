// Shared campaign data for Campaign.dc.html (mirror of the main page constants)
const ESTABLISH_GROUPS = [
  [["photo-1", "Photography", "4 / 5", "uploads/Instagram post - 1.png"], ["photo-2", "Photography", "4 / 5", "uploads/Instagram post - 2.png"], ["photo-3", "Photography", "4 / 5", "uploads/Instagram post - 3.png"], ["ooh-billboard", "OOH, Billboard", "4 / 5", "uploads/billboard.png"], ["photo-pret", "Photography", "1126 / 1160", "uploads/Screenshot 2026-10-04 at 3.40.32 PM.png"], ["photo-salon", "Photography", "946 / 1050", "uploads/Screenshot 2026-10-04 at 3.41.04 PM.png"], ["photo-bench", "Photography", "1288 / 826", "uploads/Screenshot 2026-10-04 at 3.41.27 PM.png"], ["photo-valentino-group", "Photography", "1366 / 1086", "uploads/Screenshot 2026-10-04 at 3.53.49 PM.png"]],
  { fixed: true, items: [["social-1", "Social", "9 / 16", "", "uploads/ScreenRecording_09-27-2026 18-43-40_1.mp4", 0.07], ["social-3", "Social", "9 / 16", "", "uploads/ScreenRecording_09-27-2026 20.mp4", 0.07], ["print-magazine", "Print, Magazine", "1079 / 1457", "uploads/pasted-1790551488903-0.png"]] },
  [["ooh-bus-side", "OOH, Hampton Jitney", "3 / 2", "uploads/Copy of 260605004-0_NYC_HJ_BelmontPark_7-26-2.jpg"], ["ooh-bus-rear", "OOH, Hampton Jitney", "3 / 2", "uploads/Copy of 260605004-0_NYC_HJ_BelmontPark_7-26-9.jpg"], ["ooh-ferry", "OOH, Fire Island ferry", "3 / 2", "uploads/Belmont Park Village_FireIsland_InstallShots21.JPEG"]]
];
const DENIM_GROUPS = [
  [["video-1", "Video", "9 / 16", "", "uploads/VIDEO 6.Mp4"], ["photo-1", "Photography", "2 / 3", "uploads/000012620015 copy.jpg"], ["photo-3", "Photography", "2510 / 1484", "uploads/BPVStyleBlueprint_-011 copy.jpg"], ["social-2", "Social", "9 / 16", "uploads/YOUR_STYLE_BLUEPRINT- copy.png"], ["social-3", "Social", "9 / 16", "uploads/YOUR_STYLE_BLUEPRINT-3 copy.png"], ["video-2", "Video", "9 / 16", "", "uploads/MOE_1_V2_SUBBED.mp4"]]
];
const FALL_GROUPS = [
  [["photo-1", "Photography", "2 / 3", "uploads/BPV_8697 copy.jpeg"], ["print-fall", "Print, Magazine", "1024 / 1536", "uploads/pasted-1790561915138-0.png"], ["denim-v6", "Video", "9 / 16", "", "uploads/VIDEO 6.Mp4"], ["denim-p1", "Photography", "2 / 3", "uploads/000012620015 copy.jpg"], ["photo-2", "Photography", "2 / 3", "uploads/BPV_9183 copy.jpeg"], ["photo-3", "Photography", "2 / 3", "uploads/BPV_9284 copy.jpeg"], ["photo-4", "Photography", "2 / 3", "uploads/BPV_9453 copy.jpeg"], ["photo-5", "Photography", "2 / 3", "uploads/BPV_9594 copy.jpeg"], ["still-009", "Still life", "4 / 5", "uploads/Digital_Still_Life-009 copy.jpg"], ["still-024", "Still life", "4 / 5", "uploads/Digital_Still_Life-024 copy.jpg"], ["photo-6", "Photography", "2 / 3", "uploads/BPV_9476 copy.jpeg"], ["fd-296", "Father's Day", "4 / 5", "uploads/Father_s Day 2026_296 copy.jpg"], ["fd-499", "Father's Day", "4 / 5", "uploads/Father_s Day 2026_499 copy.jpg"], ["photo-7", "Photography", "3 / 4", "uploads/IMG_0384 copy.JPG"]]
];
const GALLERY_EXTRAS = { "fall-layering-denim": DENIM_GROUPS.flatMap(g => g.items || g).concat([["denim-email", "Email", "", "uploads/YSB Email Header copy.png"]]), "holiday-ny": [
  ["hx-0", "Photography", "", "uploads/HOLIDAY_MAYA FUHR-12.JPEG"],
  ["hx-1", "Photography", "", "uploads/63460007.JPG"],
  ["hx-2", "Photography", "", "uploads/63460011.JPG"],
  ["hx-3", "Social", "", "uploads/Holiday GG Carousel 1.PNG"],
  ["hx-5", "Social", "", "uploads/Holiday GG Carousel 2.PNG"],
  ["hx-7", "Social", "", "uploads/Holiday GG Carousel 4.PNG"],
  ["hx-8", "Digital", "", "uploads/Screenshot 2026-09-27 at 9.52.51 PM.png"],
  ["hv-0", "Video", "", "", "uploads/IMG_0830 2.mp4"],
  ["hv-1", "Video", "", "", "uploads/IMG_0879 2.mp4"],
  ["hv-2", "Video", "", "", "uploads/Outro.MP4"],
  ["hv-3", "Video", "", "", "uploads/copy_B0A2A6DA-C1AD-4DD1-8BD8-379701F9FC20.mp4"],
  ["hv-4", "Video", "", "", "uploads/SLIDE 1 - INTRO.mp4"],
  ["hv-5", "Video", "", "", "uploads/SLIDE 4 - GIANVITO.mp4"]
], "fall-layering": [
  ["fd-x-594", "Father's Day", "", "uploads/Father_s Day 2026_594 copy.jpg"],
  ["fd-x-136", "Father's Day", "", "uploads/Father_s Day 2026_136 copy.jpg"],
  ["fd-x-445", "Father's Day", "", "uploads/Father_s Day 2026_445 copy.jpg"],
  ["x-1", "Photography", "", "uploads/Product/BPV_8697 copy.jpeg"],
  ["x-2", "Photography", "", "uploads/Product/BPV_9117 copy.jpeg"],
  ["x-3", "Photography", "", "uploads/Product/BPV_9183 copy.jpeg"],
  ["x-4", "Photography", "", "uploads/Product/BPV_9194 copy.jpeg"],
  ["x-5", "Photography", "", "uploads/Product/BPV_9274 copy.jpeg"],
  ["x-6", "Photography", "", "uploads/Product/BPV_9284 copy.jpeg"],
  ["x-7", "Photography", "", "uploads/Product/BPV_9453 copy.jpeg"],
  ["x-8", "Photography", "", "uploads/Product/BPV_9476 copy.jpeg"],
  ["x-9", "Photography", "", "uploads/Product/BPV_9594 copy.jpeg"],
  ["x-10", "Still life", "", "uploads/Product/Digital_Still_Life-009 copy.jpg"],
  ["x-11", "Still life", "", "uploads/Product/Digital_Still_Life-013 copy.jpg"],
  ["x-12", "Still life", "", "uploads/Product/Digital_Still_Life-018 copy.jpg"],
  ["x-13", "Still life", "", "uploads/Product/Digital_Still_Life-024 copy.jpg"],
  ["x-14", "Father's Day gift guide", "", "uploads/Product/FATHERS_DAY_GG_06.05-01 copy.png"],
  ["x-15", "Father's Day", "", "uploads/Product/Father_s Day 2026_136 copy.jpg"],
  ["x-16", "Father's Day", "", "uploads/Product/Father_s Day 2026_296 copy.jpg"],
  ["x-17", "Father's Day", "", "uploads/Product/Father_s Day 2026_331 copy.jpg"],
  ["x-18", "Father's Day", "", "uploads/Product/Father_s Day 2026_499 copy.jpg"],
  ["x-19", "Photography", "", "uploads/Product/IMG_0384 copy.JPG"],
  ["x-20", "Social", "", "uploads/Product/Instagram story - 113 copy.png"],
  ["x-21", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-01 copy.png"],
  ["x-22", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-02 copy.png"],
  ["x-23", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-03 copy.png"],
  ["x-24", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-04 copy.png"],
  ["x-25", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-05 copy.png"],
  ["x-26", "Mother's Day gift guide", "", "uploads/Product/MOTHERS_DAY_GG_04_15-06 copy.png"]
] };
const CASE_GROUPS = { holiday: ESTABLISH_GROUPS, "denim-aug": DENIM_GROUPS, "fall-layering": FALL_GROUPS, "holiday-ny": [[["holiday-valentino", "Photography", "3 / 2", "uploads/12375A6-R01-022_Valentino.jpg"], ["h-maya", "Photography", "4 / 5", "uploads/HOLIDAY_MAYA FUHR-12.JPEG"], ["h-6346-7", "Photography", "4 / 5", "uploads/63460007.JPG"], ["h-gg-1", "Social", "4 / 5", "uploads/Holiday GG Carousel 1.PNG"]]] };
const CAMPAIGNS = [
  { key: "holiday", title: "Awareness Campaigns", meta: "", tags: ["Producer", "Styling", "Creative Direction", "Scripting", "Design"], support: "I helped take the campaign from idea to execution, working alongside our external agency across creative development, production and post. My role touched nearly every part of the process: casting and talent contracts, budget tracking, photography shot lists, scriptwriting and AI voiceover development, and product pulls with the stylist.\n\nFollowing the shoot, I led creative selects with the full campaign ecosystem in mind, determining which imagery would translate into OOH, billboards, Jitney and local ferry wraps, digital media and other graphic applications. I also reworked campaign footage into social-first edits, identifying the moments, pacing and storytelling that would make the larger campaign feel native to social. Throughout the process, I focused on protecting the creative vision while making sure every piece worked for the channel it needed to live in.", concept: "The goal was to position Belmont Park Village as more than a place to shop. It was a destination worth spending the day at.\n\nIn just 30 seconds, we needed to capture the full experience: the ease, energy and glamour of a day at the Village, the value of luxury outlet shopping, and the added appeal of everything happening just next door. The challenge was to turn all of that into one clear story that could build awareness, create urgency and give people a reason to make the trip.", video: "assets/establishing-hero.mp4" },
  { key: "fall-layering", title: "Seasonal Retail Campaigns", meta: "", heroSrc: "uploads/BPV_8907.jpeg" },
  { key: "holiday-ny", title: "Seasonal and Cultural Campaigns", meta: "", heroSrc: "uploads/12375A6-R01-022_Valentino.jpg" }
];
const TAGS = ["Creative Direction", "Production", "Design", "Copy"];
const SHOOT_RANK = { "fall-layering": (src) => /000012620015|BPVStyleBlueprint|YOUR_STYLE_BLUEPRINT|YSB|VIDEO 6|MOE_1/i.test(src) ? 1 : /Father|FATHERS/i.test(src) ? 2 : /MOTHERS|Still_Life|Instagram story/i.test(src) ? 3 : 0 };
const GALLERY_PINS = { holiday: { "Instagram post - 1.png": 0, "Copy of 260605004-0_NYC_HJ_BelmontPark_7-26-2.jpg": 1, "ScreenRecording_09-27-2026 18-43-40_1.mp4": 2, "Screenshot 2026-10-04 at 3.40.32 PM.png": 3, "billboard.png": 4, "Instagram post - 2.png": 5, "pasted-1790551488903-0.png": 6, "Screenshot 2026-10-04 at 3.41.27 PM.png": 7, "Belmont Park Village_FireIsland_InstallShots21.JPEG": 8, "Instagram post - 3.png": 9, "ScreenRecording_09-27-2026 20.mp4": 10, "Screenshot 2026-10-04 at 3.41.04 PM.png": 11, "Copy of 260605004-0_NYC_HJ_BelmontPark_7-26-9.jpg": 12, "Screenshot 2026-10-04 at 3.53.49 PM.png": 13 }, "holiday-ny": { "Outro.MP4": 1, "copy_B0A2A6DA-C1AD-4DD1-8BD8-379701F9FC20.mp4": 2 }, "fall-layering": { "BPV_9594 copy.jpeg": 0, "BPV_9453 copy.jpeg": 3, "BPV_9194 copy.jpeg": 4 } };
const applyPins = (key, list) => {
  const pins = GALLERY_PINS[key]; if (!pins) return list;
  const name = a => (a.src || a.video).split("/").pop();
  const pinned = list.filter(a => name(a) in pins).sort((x, y) => pins[name(x)] - pins[name(y)]);
  const rest = list.filter(a => !(name(a) in pins));
  pinned.forEach(a => rest.splice(Math.min(pins[name(a)], rest.length), 0, a));
  return rest;
};
const sectionize = (key, assets) => {
  const rank = SHOOT_RANK[key];
  if (!rank) return [applyPins(key, assets)];
  const out = [];
  assets.forEach(a => { const r = rank(a.src || a.video); (out[r] = out[r] || []).push(a); });
  const res = out.filter(Boolean);
  if (res[0]) res[0] = applyPins(key, res[0]);
  return res;
};
export const CAMPAIGN_LIST = CAMPAIGNS.map((c, i) => ({ ...c, num: String(i + 1).padStart(2, "0"), assets: (() => { const base = (CASE_GROUPS[c.key] || []).flatMap(g => g.items || g); const seen = new Set(base.map(x => (x[3] || x[4] || "").split("/").pop())); return base.concat([...(c.key === "fall-layering" ? GALLERY_EXTRAS["fall-layering-denim"] : []), ...(GALLERY_EXTRAS[c.key] || [])].filter(x => { const n = (x[3] || x[4]).split("/").pop(); if (seen.has(n)) return false; seen.add(n); return true; })); })().map(([k, label, r, src, video, crop]) => ({ key: k, label, ratio: r, src: src || "", video: video || "", crop: crop || 0 })), tags: c.tags || TAGS })).map(c => { const sections = sectionize(c.key, c.assets); return { ...c, sections, assets: sections.flat() }; });

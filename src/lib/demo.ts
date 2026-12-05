// Demo seed data — clearly marked DEMO. Never presented as verified real impact.
export const DEMO_PASSWORD_HASH = "$2b$10$1cTpIi0sqs48eDUbpttA..nhBBdK8EkKLCMEO07eDcTe9JIUfoF2C"; // demo1234
export const DEMO_ADMIN_EMAIL = "admin@amigach.demo";

export interface DemoUser { id: string; name: string; email: string; role: "user" | "moderator" | "admin"; xp: number; streak: number; division: string; district: string; }
export const DEMO_USERS: DemoUser[] = [
  { id: "u1", name: "Rahima Akter", email: "rahima@amigach.demo", role: "user", xp: 820, streak: 12, division: "Dhaka", district: "Dhaka" },
  { id: "u2", name: "Tanvir Hasan", email: "tanvir@amigach.demo", role: "user", xp: 1540, streak: 21, division: "Chattogram", district: "Chattogram" },
  { id: "u3", name: "Nusrat Jahan", email: "nusrat@amigach.demo", role: "moderator", xp: 640, streak: 7, division: "Sylhet", district: "Sylhet" },
  { id: "u4", name: "Arif Rahman", email: "arif@amigach.demo", role: "user", xp: 210, streak: 4, division: "Khulna", district: "Khulna" },
  { id: "admin1", name: "Ami Gach Admin", email: DEMO_ADMIN_EMAIL, role: "admin", xp: 0, streak: 0, division: "Dhaka", district: "Dhaka" },
];

export interface DemoSpecies { id: string; name: string; scientificName: string; banglaName: string; description: string; native: boolean; co2PerYearKg: number; }
export const DEMO_SPECIES: DemoSpecies[] = [
  { id: "sp1", name: "Mango", scientificName: "Mangifera indica", banglaName: "আম", description: "Bangladesh's beloved fruit tree, planted in homesteads across the country.", native: true, co2PerYearKg: 21 },
  { id: "sp2", name: "Neem", scientificName: "Azadirachta indica", banglaName: "নিম", description: "A hardy medicinal tree that thrives in dry soil and purifies the air.", native: true, co2PerYearKg: 18 },
  { id: "sp3", name: "Banyan", scientificName: "Ficus benghalensis", banglaName: "বট", description: "The national tree of Bangladesh — a long-lived shade giant.", native: true, co2PerYearKg: 28 },
  { id: "sp4", name: "Jackfruit", scientificName: "Artocarpus heterophyllus", banglaName: "কাঁঠাল", description: "Our national fruit tree, giving shade and the world's largest fruit.", native: true, co2PerYearKg: 22 },
  { id: "sp5", name: "Mahogany", scientificName: "Swietenia mahagoni", banglaName: "মেহগনি", description: "A valuable timber tree widely planted in social forestry programmes.", native: false, co2PerYearKg: 24 },
  { id: "sp6", name: "Rain Tree", scientificName: "Samanea saman", banglaName: "রেইন ট্রি", description: "A broad-canopied roadside tree that cools villages and towns.", native: false, co2PerYearKg: 26 },
  { id: "sp7", name: "Coconut", scientificName: "Cocos nucifera", banglaName: "নারিকেল", description: "A coastal favourite — every part of the tree is useful.", native: true, co2PerYearKg: 16 },
  { id: "sp8", name: "Guava", scientificName: "Psidium guajava", banglaName: "পেয়ারা", description: "A fast-growing fruit tree perfect for small homestead gardens.", native: true, co2PerYearKg: 14 },
  { id: "sp9", name: "Krishnachura", scientificName: "Delonix regia", banglaName: "কৃষ্ণচূড়া", description: "A native flowering tree that paints Bangladeshi streets red in summer.", native: true, co2PerYearKg: 19 },
];

export interface DemoTree {
  id: string; name: string; speciesId: string; planterId: string; plantingDate: string;
  division: string; district: string; upazila: string; location: string;
  latitude?: number; longitude?: number; description: string; plantationType: string;
  verificationStatus: "pending" | "verified" | "rejected"; growthStage: string; healthStatus: string;
  imageUrl: string; careCount: number;
}
const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/600`;
export const DEMO_TREES: DemoTree[] = [
  { id: "t1", name: "Rahima's Mango", speciesId: "sp1", planterId: "u1", plantingDate: "2026-06-05", division: "Dhaka", district: "Dhaka", upazila: "Savar", location: "Savar, near Jahangirnagar University road", latitude: 23.8799, longitude: 90.2695, description: "Planted on World Environment Day with my family. It survived the monsoon and is growing fast.", plantationType: "Homestead", verificationStatus: "verified", growthStage: "Young Tree", healthStatus: "Healthy", imageUrl: img("ami-mango"), careCount: 9 },
  { id: "t2", name: "Neem at the School Gate", speciesId: "sp2", planterId: "u2", plantingDate: "2026-03-12", division: "Chattogram", district: "Chattogram", upazila: "Patiya", location: "Patiya High School campus", latitude: 22.3569, longitude: 91.7832, description: "Planted so students get shade in the afternoon. The school caretaker waters it daily.", plantationType: "Institutional", verificationStatus: "verified", growthStage: "Growing Tree", healthStatus: "Healthy", imageUrl: img("ami-neem"), careCount: 14 },
  { id: "t3", name: "Old Banyan of the Haor", speciesId: "sp3", planterId: "u3", plantingDate: "2025-11-20", division: "Sylhet", district: "Sunamganj", upazila: "Tahirpur", location: "Near Tanguar Haor embankment", latitude: 25.1236, longitude: 91.0704, description: "A banyan planted to protect the embankment and give shelter to travellers.", plantationType: "Community", verificationStatus: "verified", growthStage: "Mature Tree", healthStatus: "Healthy", imageUrl: img("ami-banyan"), careCount: 26 },
  { id: "t4", name: "Jackfruit for the Village", speciesId: "sp4", planterId: "u4", plantingDate: "2026-07-18", division: "Khulna", district: "Khulna", upazila: "Dumuria", location: "Dumuria village homestead", latitude: 22.8456, longitude: 89.5403, description: "Planted in my grandmother's yard. She asked for a jackfruit tree for the next generation.", plantationType: "Homestead", verificationStatus: "verified", growthStage: "Sprout", healthStatus: "Healthy", imageUrl: img("ami-jack"), careCount: 4 },
  { id: "t5", name: "Mahogany Row", speciesId: "sp5", planterId: "u2", plantingDate: "2026-08-02", division: "Rajshahi", district: "Rajshahi", upazila: "Paba", location: "Roadside plantation, Paba", latitude: 24.3745, longitude: 88.6042, description: "Part of a roadside social forestry row — five mahogany saplings in a line.", plantationType: "Roadside", verificationStatus: "pending", growthStage: "Seed", healthStatus: "Healthy", imageUrl: img("ami-mahogany"), careCount: 1 },
  { id: "t6", name: "Coconut by the River", speciesId: "sp7", planterId: "u1", plantingDate: "2026-05-30", division: "Barishal", district: "Barishal", upazila: "Bakerganj", location: "Bakerganj riverbank homestead", latitude: 22.701, longitude: 90.3535, description: "A coconut palm to hold the riverbank soil and feed the family.", plantationType: "Homestead", verificationStatus: "verified", growthStage: "Young Tree", healthStatus: "Healthy", imageUrl: img("ami-coconut"), careCount: 8 },
  { id: "t7", name: "Guava in the Courtyard", speciesId: "sp8", planterId: "u4", plantingDate: "2026-09-10", division: "Rangpur", district: "Rangpur", upazila: "Sadar", location: "Rangpur town courtyard", latitude: 25.7439, longitude: 89.2752, description: "A small guava tree the children water every morning before school.", plantationType: "Homestead", verificationStatus: "pending", growthStage: "Sprout", healthStatus: "Healthy", imageUrl: img("ami-guava"), careCount: 3 },
  { id: "t8", name: "Krishnachura Avenue", speciesId: "sp9", planterId: "u3", plantingDate: "2026-04-14", division: "Mymensingh", district: "Mymensingh", upazila: "Sadar", location: "Mymensingh town road", latitude: 24.7471, longitude: 90.4203, description: "Planted on Pahela Boishakh — one day this road will bloom red.", plantationType: "Roadside", verificationStatus: "verified", growthStage: "Growing Tree", healthStatus: "Healthy", imageUrl: img("ami-krishna"), careCount: 12 },
];

export interface DemoMission { id: string; title: string; description: string; type: string; endDate: string; xpReward: number; requirements: string; status: "active" | "upcoming" | "ended"; }
export const DEMO_MISSIONS: DemoMission[] = [
  { id: "m1", title: "Plant Your First Tree", description: "Plant and register your very first tree on Ami Gach.", type: "plant", endDate: "2026-12-31", xpReward: 100, requirements: "1 verified tree", status: "active" },
  { id: "m2", title: "Water Your Tree for 7 Days", description: "Log a watering update for 7 days in a row.", type: "care", endDate: "2026-12-31", xpReward: 30, requirements: "7 watering updates", status: "active" },
  { id: "m3", title: "Adopt a Tree", description: "Adopt a tree that needs a caretaker.", type: "adopt", endDate: "2026-12-31", xpReward: 30, requirements: "1 approved adoption", status: "active" },
  { id: "m4", title: "Plant 5 Native Trees", description: "Plant five native Bangladeshi species.", type: "plant", endDate: "2027-03-31", xpReward: 50, requirements: "5 verified native trees", status: "active" },
  { id: "m5", title: "Join a Community Forest", description: "Become a member of any community forest.", type: "community", endDate: "2026-12-31", xpReward: 30, requirements: "1 forest membership", status: "active" },
  { id: "m6", title: "Monsoon Plantation Drive", description: "Plant during the monsoon season drive.", type: "plant", endDate: "2027-06-30", xpReward: 50, requirements: "3 trees in monsoon", status: "upcoming" },
];

export interface DemoForest { id: string; name: string; description: string; division: string; district: string; location: string; organizerId: string; goalTrees: number; plantedTrees: number; members: number; }
export const DEMO_FORESTS: DemoForest[] = [
  { id: "f1", name: "Savar Green Belt", description: "A community forest along the Savar green belt — schools, families and volunteers planting together.", division: "Dhaka", district: "Dhaka", location: "Savar", organizerId: "u1", goalTrees: 500, plantedTrees: 214, members: 86 },
  { id: "f2", name: "Chattogram Hills Revival", description: "Restoring native trees on the Chattogram hill slopes with local youth groups.", division: "Chattogram", district: "Chattogram", location: "Patiya hills", organizerId: "u2", goalTrees: 1000, plantedTrees: 431, members: 142 },
  { id: "f3", name: "Haor Shade Project", description: "Shade trees for haor travellers and embankment protection in Sunamganj.", division: "Sylhet", district: "Sunamganj", location: "Tahirpur", organizerId: "u3", goalTrees: 300, plantedTrees: 97, members: 54 },
];

export interface DemoStory { id: string; title: string; content: string; authorId: string; treeId?: string; coverImage: string; date: string; }
export const DEMO_STORIES: DemoStory[] = [
  { id: "s1", title: "The mango tree my father planted", authorId: "u1", treeId: "t1", coverImage: img("story-mango"), date: "2026-11-28", content: "My father planted a mango tree the year I was born. This year I planted one for my daughter. A tree is the slowest, kindest gift you can give the future — it asks for water and patience, and gives shade for generations." },
  { id: "s2", title: "One neem, one classroom of shade", authorId: "u2", treeId: "t2", coverImage: img("story-neem"), date: "2026-11-15", content: "The afternoon sun used to make our classroom unbearable. The neem we planted by the school gate is now tall enough to shade the whole veranda. The students water it in turns — it is their tree now, not mine." },
  { id: "s3", title: "Why I plant on Pahela Boishakh", authorId: "u3", treeId: "t8", coverImage: img("story-boishakh"), date: "2026-04-14", content: "Every Pahela Boishakh I plant a tree instead of buying something new. The Krishnachura I planted this year will bloom red long after I am gone. That is the whole point." },
];

export interface DemoAchievement { slug: string; name: string; description: string; icon: string; xpReward: number; requirement: string; }
export const DEMO_ACHIEVEMENTS: DemoAchievement[] = [
  { slug: "first-tree", name: "First Tree", description: "Plant your first tree.", icon: "Sprout", xpReward: 50, requirement: "1 verified tree" },
  { slug: "green-beginner", name: "Green Beginner", description: "Reach 100 XP.", icon: "Leaf", xpReward: 20, requirement: "100 XP" },
  { slug: "streak-7", name: "7-Day Care Streak", description: "Care for your trees 7 days in a row.", icon: "Flame", xpReward: 30, requirement: "7-day streak" },
  { slug: "ten-trees", name: "10 Trees Planted", description: "Plant 10 verified trees.", icon: "Trees", xpReward: 100, requirement: "10 verified trees" },
  { slug: "community-helper", name: "Community Helper", description: "Join a community forest.", icon: "Users", xpReward: 30, requirement: "1 forest membership" },
  { slug: "tree-guardian", name: "Tree Guardian", description: "Keep a tree alive for 100 days.", icon: "ShieldCheck", xpReward: 50, requirement: "100-day survival" },
  { slug: "forest-builder", name: "Forest Builder", description: "Contribute 25 trees to a community forest.", icon: "TreePine", xpReward: 100, requirement: "25 forest trees" },
  { slug: "journey-100", name: "100-Day Green Journey", description: "Stay active on Ami Gach for 100 days.", icon: "Sun", xpReward: 100, requirement: "100 active days" },
];

export const DEMO_TESTIMONIALS = [
  { name: "Shamim Ara", role: "Teacher, Patiya", text: "My students now compete to water the school neem. Ami Gach turned a chore into their favourite game." },
  { name: "Karim Uddin", role: "Farmer, Dumuria", text: "I planted jackfruit for my grandchildren. The app reminds me to care for it — and I can see it growing, day by day." },
  { name: "Farhana Islam", role: "Student, Dhaka", text: "The garden on my phone grows when my real tree grows. That small thing keeps me going back to water it." },
];

export const DIVISIONS = ["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal", "Rangpur", "Mymensingh"];
export const DISTRICTS: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Tangail", "Manikganj"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Cumilla", "Noakhali"],
  Sylhet: ["Sylhet", "Sunamganj", "Moulvibazar", "Habiganj"],
  Khulna: ["Khulna", "Jessore", "Satkhira", "Bagerhat"],
  Rajshahi: ["Rajshahi", "Bogra", "Pabna", "Natore"],
  Barishal: ["Barishal", "Bhola", "Patuakhali", "Barguna"],
  Rangpur: ["Rangpur", "Dinajpur", "Kurigram", "Nilphamari"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

// seed.cjs
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function seed() {
  // --- Seed FIP modules ---
  const modules = [
    { id: "mod01", title: "Orientation & VIT Culture", description: "Intro to VIT Chennai’s vision, structure, and campus resources.", order: 1 },
    { id: "mod02", title: "Academic Regulations & Policies", description: "Covers FFCS, OBE, evaluation methods, and institutional policies.", order: 2 },
    { id: "mod03", title: "Teaching Methodologies", description: "Active learning, flipped classroom, rubrics, and assessment design.", order: 3 },
    { id: "mod04", title: "Research & Innovation", description: "Research policies, grants, SpoRIC, IPR, and publishing guidance.", order: 4 },
    { id: "mod05", title: "Student Mentoring Practices", description: "Proctoring, counselling, and mentoring strategies.", order: 5 },
    { id: "mod06", title: "Ethics & Professionalism", description: "Academic integrity, plagiarism policy, and professional conduct.", order: 6 }
  ];

  for (const m of modules) {
    await db.collection("fip_modules").doc(m.id).set({
      title: m.title,
      description: m.description,
      order: m.order,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`Seeded module: ${m.id}`);
  }

  // --- Seed demo faculty users with reflections ---
  const demoUsers = [
    {
      uid: "faculty1-uid", // replace with real UID
      name: "Dr. Asha R",
      email: "faculty1@vit.ac.in",
      modulesCompleted: ["mod01", "mod02", "mod03"],
      reflections: [
        { moduleId: "mod01", text: "Really enjoyed this module. Learned a lot about campus culture.", date: new Date() },
        { moduleId: "mod02", text: "Important insights on academic policies, will use in mentoring sessions.", date: new Date() }
      ]
    },
    {
      uid: "faculty2-uid", // replace with real UID
      name: "Prof. Raj Kumar",
      email: "faculty2@vit.ac.in",
      modulesCompleted: ["mod01", "mod04"],
      reflections: [
        { moduleId: "mod01", text: "Great introduction to VIT culture.", date: new Date() },
        { moduleId: "mod04", text: "Research module was insightful.", date: new Date() }
      ]
    }
  ];

  for (const u of demoUsers) {
    await db.collection("users").doc(u.uid).set({
      name: u.name,
      email: u.email,
      modulesCompleted: u.modulesCompleted,
      reflections: u.reflections,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`Seeded demo user: ${u.name}`);
  }

  console.log("✅ All modules, users, and sample reflections seeded successfully!");
  process.exit(0);
}

seed().catch(err => {
  console.error("❌ Seeding failed", err);
  process.exit(1);
});

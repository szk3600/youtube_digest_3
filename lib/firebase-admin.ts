// lib/firebase-admin.ts
import * as admin from "firebase-admin";
import { App, getApps } from "firebase-admin/app";

export const getAdminApp = (): App => {
  const activeApps = getApps();
  if (activeApps.length > 0) {
    return activeApps[0];
  }

  return admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
      // ここが PROJECT_ID と同じか、それに .firebasestorage.app が付いたもの
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    });
};

export const adminStorage = admin.storage(getAdminApp());
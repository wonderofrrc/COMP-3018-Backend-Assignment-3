import { initializeApp, cert, ServiceAccount, getApps } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import fs from "fs";
import path from "path";

const serviceAccountPath: string = path.resolve(
    __dirname,
    "../serviceAccountKey.json"
);

if (getApps().length === 0) {
    const serviceAccount: ServiceAccount = JSON.parse(
        fs.readFileSync(serviceAccountPath, "utf8")
    ) as ServiceAccount;

    initializeApp({
        credential: cert(serviceAccount),
    });
}

const db: Firestore = getFirestore();

export { db };

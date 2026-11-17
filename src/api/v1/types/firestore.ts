import { Timestamp, FieldValue } from "firebase-admin/firestore";

export type FirestoreDataTypes =
    | string
    | number
    | boolean
    | null
    | Timestamp
    | FieldValue;

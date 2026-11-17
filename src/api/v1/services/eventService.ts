import { Event } from "../models/eventModel";
import {
    createDocument,
    getDocumentById,
    getDocuments,
} from "../repositories/firestoreRepository";

const COLLECTION: string = "events";

export type CreateEventInput = {
    name: string;
    date: Date;
    capacity: number;
    registrationCount: number;
    status: string;
    category: string;
};

const mapEvent = (
    id: string,
    data: FirebaseFirestore.DocumentData
): Event => {
    return {
        id: id,
        name: data.name as string,
        date: data.date?.toDate ? data.date.toDate() : (data.date as Date),
        capacity: data.capacity as number,
        registrationCount: data.registrationCount as number,
        status: data.status as string,
        category: data.category as string,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
    };
};

export const getAllEvents = async (): Promise<Event[]> => {
    try {
        const snapshot: FirebaseFirestore.QuerySnapshot =
            await getDocuments(COLLECTION);
        const events: Event[] = snapshot.docs.map(
            (doc: FirebaseFirestore.QueryDocumentSnapshot): Event => {
                return mapEvent(doc.id, doc.data());
            }
        );
        return events;
    } catch (error: unknown) {
        throw error;
    }
};

export const getEventById = async (id: string): Promise<Event | null> => {
    try {
        const doc: FirebaseFirestore.DocumentSnapshot | null =
            await getDocumentById(COLLECTION, id);

        if (!doc) {
            return null;
        }

        return mapEvent(doc.id, doc.data() as FirebaseFirestore.DocumentData);
    } catch (error: unknown) {
        throw error;
    }
};

export const createEvent = async (
    eventData: CreateEventInput
): Promise<Event> => {
    try {
        const now: Date = new Date();
        const newEventData: Omit<Event, "id"> = {
            ...eventData,
            createdAt: now,
            updatedAt: now,
        };

        const id: string = await createDocument<Event>(
            COLLECTION,
            newEventData
        );
        return { id: id, ...newEventData };
    } catch (error: unknown) {
        throw error;
    }
};

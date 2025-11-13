
export interface User {
    id: string;
    email: string;
    name: string;
    profilePictureUrl?: string;
    bio?: string;
    location?: string;
}

export interface DiaryPage {
    id: string;
    userId: string;
    title: string;
    content: string;
    createdAt: string;
    isPublic: boolean;
    password?: string;
}

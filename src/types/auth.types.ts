export interface ILoginResponse {
    token: string;
    accessToken: string;
    refreshToken: string; 
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null | undefined;
        role: string;
        status: string;
        isDeleted: boolean;
        deletedAt?: Date | null | undefined;
    };
}
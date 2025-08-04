
export interface UserDataBase {
    id: number;
    fullName: string;
    phone: string;
    email: string;
}

export interface UserDataVerbose {
    id: number;
    fullName: string;
    phone: string;
    email: string;
    hireDate: Date;
    position: string;
    department: string;
}
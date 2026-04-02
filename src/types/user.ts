export interface RegistrationData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export type RegistrationErrors = Record<keyof RegistrationData, string>;

export type FormStatus = 'idle' | 'loading' | 'success' | 'error';
export type AdministratorRole = "ADMIN" | "SUPERUSER";

export interface Administrator {
  id: string;
  name: string;
  email: string;
  role: AdministratorRole;
  createdAt: string;
}

export interface AdministratorsListData {
  administrators: Administrator[];
}

export interface CreateAdministratorPayload {
  name: string;
  email: string;
  password: string;
}

export interface CreateAdministratorData {
  administrator: Administrator;
}

export type ApiStatus = "success" | "fail" | "error";

export interface ApiResponse<T> {
  status: ApiStatus;
  message: string;
  data: T;
}

export interface TaskConfig {
    protocol: "http" | "tcp";
    container_port: number;
}

export interface Instance {
    id: number;
    task_name: string;
    endpoint: string;
    expires_at: string;
    status: "Running" | "Stopped" | "Expired";
}

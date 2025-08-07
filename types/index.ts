export interface TaskEntry {
    name: string;
    protocol: string;
    container_port: number;
}

export interface Instance {
    id: number;
    task_name: string;
    expires_in_secs: number;
    port: number;
    container_id: string;
    status: "Running" | "Stopped" | "Expired";
}

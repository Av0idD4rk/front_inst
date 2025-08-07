import { FC } from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "shadcn/ui/card";
import { Button } from "shadcn/ui/button";

interface TaskCardProps {
    name: string;
    protocol: "http" | "tcp";
    onClick: () => void;
}

const TaskCard: FC<TaskCardProps> = ({ name, protocol, onClick }) => (
    <Card>
        <CardHeader>
            <CardTitle className="capitalize">{name.replace(/_/g," ")}</CardTitle>
            <CardDescription>{protocol.toUpperCase()} task</CardDescription>
        </CardHeader>
        <div className="p-4">
            <Button onClick={onClick}>Start Instance</Button>
        </div>
    </Card>
);

export default TaskCard;

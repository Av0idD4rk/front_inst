"use client";

import { FC, useState } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter } from "shadcn/ui/dialog";
import { Button } from "shadcn/ui/button";
import { Input } from "shadcn/ui/input";
import { API_URL, authFetch } from "../lib/api";
import { Instance } from "../types";

interface InstanceModalProps {
    taskName: string;
    token: string;
    onClose: () => void;
    onInstanceChange: (instances: Instance[]) => void;
}

const InstanceModal: FC<InstanceModalProps> = ({
                                                   taskName, token, onClose, onInstanceChange,
                                               }) => {
    const [busy, setBusy] = useState(false);
    const [inst, setInst] = useState<Instance | null>(null);

    async function start() {
        setBusy(true);
        const res = await authFetch(`${API_URL}/deploy`, token, {
            method: "POST",
            body: JSON.stringify({ task: taskName }),
        });
        const data: { instance: Instance; endpoint: string } = await res.json();
        setInst(data.instance);
        // refresh list
        const all = await authFetch(`${API_URL}/instances`, token).then(r => r.json());
        onInstanceChange(all);
        setBusy(false);
    }

    async function act(action: "stop"|"restart"|"extend") {
        if (!inst) return;
        setBusy(true);
        await authFetch(`${API_URL}/${action}`, token, {
            method: "POST",
            body: JSON.stringify({ instance_id: inst.id }),
        });
        // refresh
        const all = await authFetch(`${API_URL}/instances`, token).then(r => r.json());
        onInstanceChange(all);
        setBusy(false);
    }

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogTrigger asChild><></DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <h3 className="text-lg font-medium">Instance: {taskName}</h3>
                </DialogHeader>

                {!inst ? (
                    <div className="space-y-4">
                        <Button onClick={start} disabled={busy}>
                            {busy ? "Starting…" : "Start Instance"}
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <span className="font-semibold">Endpoint:</span>{" "}
                            <code className="bg-gray-100 px-1 py-0.5 rounded">
                                {inst.endpoint}
                            </code>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={() => act("extend")} disabled={busy}>
                                Extend
                            </Button>
                            <Button onClick={() => act("restart")} disabled={busy}>
                                Restart
                            </Button>
                            <Button variant="destructive" onClick={() => act("stop")} disabled={busy}>
                                Stop
                            </Button>
                        </div>
                    </div>
                )}

                <DialogFooter>
                    <Button variant="secondary" onClick={onClose}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
);
};

export default InstanceModal;

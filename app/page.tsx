'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import { fetcher, API_URL } from "../lib/api";
import { TaskConfig, Instance } from "../types";
import TaskCard from "../components/TaskCard";
import InstanceModal from "../components/InstanceModal";

export default function HomePage() {
  const { token } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Record<string,TaskConfig>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [instances, setInstances] = useState<Instance[]>([]);

  useEffect(() => {
    if (!token) return router.push("/login");
    // fetch task list from /tasks
    fetcher<Record<string, TaskConfig>>(`${API_URL}/tasks`).then(setTasks);
    // fetch user instances
    fetcher<Instance[]>(`${API_URL}/instances`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(setInstances);
  }, [token]);

  return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(tasks).map(([name, cfg]) => (
              <TaskCard
                  key={name}
                  name={name}
                  protocol={cfg.protocol}
                  onClick={() => setSelected(name)}
              />
          ))}
        </div>

        {selected && (
            <InstanceModal
                taskName={selected}
                token={token!}
                onClose={() => setSelected(null)}
                onInstanceChange={(list) => setInstances(list)}
            />
        )}

        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Your Instances</h2>
          <div className="space-y-4">
            {instances.map((inst) => (
                <div
                    key={inst.id}
                    className="p-4 bg-white rounded shadow flex justify-between items-center"
                >
                  <div>
                    <div className="font-medium">{inst.task_name}</div>
                    <div className="text-sm text-gray-500">{inst.endpoint}</div>
                  </div>
                  <div>
                    Expires in{" "}
                    <Timer expiresAt={inst.expires_at} />
                  </div>
                </div>
            ))}
          </div>
        </section>
      </>
  );
}

// Simple countdown Timer
function Timer({ expiresAt }: { expiresAt: string }) {
  const [secs, setSecs] = useState(() => Math.max(0,
      Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000)
  ));
  useEffect(() => {
    if (secs <= 0) return;
    const id = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const m = Math.floor(secs / 60), s = secs % 60;
  return <span>{m}m {s}s</span>;
}

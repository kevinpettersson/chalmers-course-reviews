import { Task } from "../model/task.interface";

export class TaskService {
    private tasks : Task[] = [];

    // Returns a deep copy of the current list of tasks
    async getTasks(): Promise<Task[]> {
        return JSON.parse(JSON.stringify(this.tasks));
    }

    // Creates a new task with the given description and adds it to the list
    // Returns a copy of the newly created task
    async addTask(description: string): Promise<Task> {
        const task = {
            id: Date.now(),
            description: description,
            done: false
        }
        this.tasks.push(task);
        return { ...task };
    }

    // Marks the task with the given id number done
    // Returns a copy of that task
    // If the task is already 'done', then it is unchanged and a copy is returned
    // If there is no task with that id number, returns 'undefined'
    async markDone(id: number): Promise<Task | undefined> {
        const task = this.tasks.find((task) => task.id === id);
        if (! task) {
            return undefined;
        }
        task.done = true;
        return { ...task };
    }
}

import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schemas'
import { eq } from 'drizzle-orm';
import formatDate from '../lib/formatDate';

@Injectable()
export class TasksService {

    constructor(@Inject("DRIZZLE") private db: NodePgDatabase<typeof schema>) { }

    private readonly logger = new Logger(TasksService.name)

    getAllTasks() {
        return this.db.select().from(schema.tasks)
    }

    async getTaskById(id: string) {
        const data = await this.db.select().from(schema.tasks).where(eq(schema.tasks.id, id))

        if (!data || data.length == 0) {
            return new NotFoundException("Task do not exist!")
        }

        return data
    }

    async createTask(title: string, description: string) {

        try {
            const result = await this.db.insert(schema.tasks).values({ title, description }).returning()
            if (!result || result.length === 0) {
                return { success: false, message: "User was not created", data: [] };
            }
            return { success: true, message: "User was created successfully!", data: result[0] }
        } catch (e) {
            this.logger.log(e)
        }
    }

    async deleteTask(id: string) {
        try {
            const deleteCount = await this.db
                .delete(schema.tasks)
                .where(eq(schema.tasks.id, id)).returning()

            if (deleteCount.length == 0) {
                return { message: "Failed to delete item!" }
            }

            return deleteCount
        } catch (e) {
            this.logger.log(e)
        }
    }
}

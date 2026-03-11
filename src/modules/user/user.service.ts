import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from "../database/schemas"
import { eq } from 'drizzle-orm';


@Injectable()
export class UserService {
    constructor(@Inject("DRIZZLE") private db: NodePgDatabase<typeof schema>) { }

    async findUser(email: string) {
        return await this.db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1).then(user => user.length ? user[0] : null)
    }
}

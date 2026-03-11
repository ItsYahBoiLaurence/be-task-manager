import { pgTable, text, date, timestamp } from "drizzle-orm/pg-core";
import { createId } from "@paralleldrive/cuid2";

export const tasks = pgTable("tasks", {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    title: text("title"),
    description: text("description").notNull(),
    time: timestamp("time").defaultNow()
})

export const users = pgTable("users", {
    id: text("id").primaryKey().notNull().$defaultFn(() => createId()),
    firstName: text("firstName").notNull(),
    lastName: text("lastName").notNull(),
    email: text("email").notNull().unique(),
    dateCreated: timestamp("dateCreated").notNull().defaultNow(),
    password: text("password").notNull()
})
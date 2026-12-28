import { db } from "../prisma/db";



export async function getUsers(page: number, limit: number) {
  const offset = (page - 1) * limit;
  return await db.orm.public.User.select(
    "id",
    "name",
    "email",
    "isAdmin",
    "createdAt",
  )
    .limit(limit)
    .offset(offset)
    .all();
}

export async function userCount() {
    return await db.orm.public.User.aggregate((u) => ({total:u.count()}))
}

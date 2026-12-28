"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { formatDate } from "@/lib/utils";

type AdminUser = {
  id: number;
  name: string | null;
  email: string;
  isAdmin: boolean;
  createdAt: string;
};

function UsersTable({ users }: { users: AdminUser[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date Joined</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="h-24 text-center text-muted-foreground"
              >
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <TableRow key={user.id}>
                {/* User */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                      {(user.name?.trim() || user.email)
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <span className="font-medium">
                      {user.name || "Unnamed user"}
                    </span>
                  </div>
                </TableCell>

                {/* Email */}
                <TableCell>{user.email}</TableCell>

                {/* Role */}
                <TableCell>
                  {user.isAdmin ? (
                    <Badge
                      variant="outline"
                      className="border-primary/25 bg-primary/10 text-primary"
                    >
                      Admin
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-border bg-muted text-muted-foreground"
                    >
                      User
                    </Badge>
                  )}
                </TableCell>

                {/* Date */}
                <TableCell className="whitespace-nowrap">
                  {formatDate(user.createdAt)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default UsersTable;
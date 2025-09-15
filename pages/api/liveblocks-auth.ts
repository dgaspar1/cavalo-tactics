import { Liveblocks } from "@liveblocks/node";
import { NextApiRequest, NextApiResponse } from "next";

/**
 * Authenticating your Liveblocks application
 * https://liveblocks.io/docs/authentication
 */

const liveblocks = new Liveblocks({
  secret: process.env.LIVEBLOCKS_SECRET_KEY!,
});

export default async function auth(req: NextApiRequest, res: NextApiResponse) {
  // Create a session for the current user (access token auth)
  const session = liveblocks.prepareSession(
    `user-${Math.floor(Math.random() * 10)}`
  );

  // Allow access to all rooms (for this demo)
  // In production, you should implement proper room access control
  session.allow(`*`, session.FULL_ACCESS);

  const { status, body } = await session.authorize();
  res.status(status).end(body);
}

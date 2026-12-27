// Shared by game creation and game editing so the two can't drift apart.

export const TARGET_POINTS = [21, 15];

// `target_points` is optional in a request (older app screens don't send it):
// leave it out and the game uses `fallback`. Returns null if it isn't allowed.
export function resolveTargetPoints(requested, fallback) {
  if (requested === undefined || requested === null) return fallback;
  return TARGET_POINTS.includes(requested) ? requested : null;
}

export const TARGET_POINTS_ERROR = `target_points must be one of: ${TARGET_POINTS.join(", ")}`;

export async function groupTargetPoints(db, groupId) {
  const { rows } = await db.query("SELECT target_points FROM groups WHERE id = $1", [groupId]);
  return rows[0]?.target_points ?? 21;
}

export function validateGameShape(match_type, side1, side2, sets) {
  if (!["singles", "doubles"].includes(match_type)) {
    return "match_type must be 'singles' or 'doubles'";
  }
  const expectedCount = match_type === "singles" ? 1 : 2;
  if (
    !Array.isArray(side1) ||
    !Array.isArray(side2) ||
    side1.length !== expectedCount ||
    side2.length !== expectedCount
  ) {
    return `Each side needs exactly ${expectedCount} player(s)`;
  }
  if (!Array.isArray(sets) || sets.length === 0) {
    return "At least one set is required";
  }
  return null;
}

export async function allPlayersAreMembers(db, groupId, side1, side2) {
  const allPlayerIds = [...side1, ...side2];
  const { rows } = await db.query(
    "SELECT user_id FROM group_members WHERE group_id = $1 AND user_id = ANY($2::int[])",
    [groupId, allPlayerIds]
  );
  return rows.length === new Set(allPlayerIds).size;
}

export function computeWinnerSide(sets) {
  let side1Sets = 0;
  let side2Sets = 0;
  for (const s of sets) {
    if (s.side1_score > s.side2_score) side1Sets++;
    else if (s.side2_score > s.side1_score) side2Sets++;
  }
  return side1Sets > side2Sets ? 1 : 2;
}

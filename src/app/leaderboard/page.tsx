import PageHeader from "@/components/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { leaderboard } from "@/lib/data";
import { Crown } from "lucide-react";

export default function LeaderboardPage() {
    const sortedLeaderboard = [...leaderboard].sort((a, b) => a.rank - b.rank);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Leaderboard"
        description="See who's at the top of the quiz arena."
      />
      <main className="flex-1 p-6 overflow-auto">
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px] text-center">Rank</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="text-right">Total Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLeaderboard.map((entry) => (
                <TableRow key={entry.userId} className={entry.rank <= 3 ? "bg-accent/20" : ""}>
                  <TableCell className="font-medium text-center">
                    <div className="flex justify-center items-center gap-2">
                        {entry.rank}
                        {entry.rank === 1 && <Crown className="text-yellow-500" size={20} />}
                        {entry.rank === 2 && <Crown className="text-slate-400" size={20} />}
                        {entry.rank === 3 && <Crown className="text-amber-700" size={20} />}
                    </div>
                  </TableCell>
                  <TableCell>{entry.userId}</TableCell>
                  <TableCell>{entry.course}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">{entry.totalPoints}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}

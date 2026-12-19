import { Link } from "react-router-dom";
import { ArrowLeft, Star, Trophy } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import { getLeaderboard } from "../../services/judgeService";
import "../../styles/Participant.css";

export default function PublicLeaderboard() {
  const leaderboard = getLeaderboard() || [];
  return (
    <div className="scrollz-landing public-leaderboard-page">
      <Navbar />
      <main className="participant-page public-leaderboard-content">
        <Link to="/" className="leaderboard-back-link"><ArrowLeft size={15} /> Return to home</Link>
        <div className="page-heading">
          <div>
            <div className="section-kicker">THE HALL OF ACHIEVEMENT</div>
            <h1>Project <span>Leaderboard.</span></h1>
            <p>Ideas rise through thoughtful review. Explore the current standings.</p>
          </div>
          <div className="heading-decoration"><Trophy size={30} /></div>
        </div>
        {leaderboard.length === 0 ? (
          <div className="empty-state"><Trophy size={42} /><h2>The leaderboard is waiting.</h2><p>Rankings will appear here after projects have been evaluated.</p></div>
        ) : (
          <div className="leaderboard-list">{leaderboard.map((entry, index) => (
            <article className="leaderboard-card" key={entry.id || index}>
              <div className="leaderboard-rank">{String(index + 1).padStart(2, "0")}</div>
              <div className="leaderboard-project"><h3>{entry.title}</h3><p>{entry.teamName || "Team not specified"}{entry.category ? ` · ${entry.category}` : ""}</p></div>
              <div className="leaderboard-score"><Star size={16} /><strong>{entry.averageScore ?? entry.totalScore ?? entry.score ?? 0}</strong><small>AVERAGE SCORE</small></div>
            </article>
          ))}</div>
        )}
      </main>
      <Footer />
    </div>
  );
}

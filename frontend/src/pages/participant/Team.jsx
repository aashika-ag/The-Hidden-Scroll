import { useState } from "react";
import { Plus, Save, ShieldCheck, Trash2, Users } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getTeam, saveTeam } from "../../services/participantService";

const MAX_TEAM_SIZE = 5;
const blankMember = () => ({ name: "", email: "" });

function existingTeammates(team) {
  const teammates = Array.isArray(team?.members) ? team.members.slice(1) : [];
  const normalized = teammates.map((member) => typeof member === "string"
    ? { name: member, email: "" }
    : { name: member?.name || "", email: member?.email || "" });
  return normalized.length ? normalized : [blankMember()];
}

export default function Team() {
  const { user } = useAuth();
  const existingTeam = getTeam();
  const [teamName, setTeamName] = useState(existingTeam?.name || "");
  const [teamDescription, setTeamDescription] = useState(existingTeam?.description || "");
  const [members, setMembers] = useState(() => existingTeammates(existingTeam));
  const [message, setMessage] = useState("");

  const updateMember = (index, field, value) => {
    setMembers((current) => current.map((member, i) => i === index ? { ...member, [field]: value } : member));
  };

  const addMember = () => {
    if (members.length + 1 >= MAX_TEAM_SIZE) return;
    setMembers((current) => [...current, blankMember()]);
    setMessage("");
  };

  const removeMember = (index) => {
    if (members.length <= 1) return;
    setMembers((current) => current.filter((_, i) => i !== index));
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!teamName.trim()) {
      setMessage("Give your clan a name before saving.");
      return;
    }
    if (members.some((member) => !member.name.trim() || !member.email.trim())) {
      setMessage("Complete each teammate's name and email, or remove the empty member row.");
      return;
    }

    const team = {
      id: existingTeam?.id || `team-${Date.now()}`,
      name: teamName.trim(),
      description: teamDescription.trim(),
      members: [
        { name: user?.name || "Team leader", email: user?.email || "" },
        ...members.map((member) => ({ name: member.name.trim(), email: member.email.trim() })),
      ],
    };

    saveTeam(team);
    setMessage("Your clan profile has been saved.");
  };

  return (
    <div className="participant-page">
      <div className="page-heading">
        <div>
          <div className="section-kicker">YOUR ALLIANCE</div>
          <h1>My <span>Clan.</span></h1>
          <p>Create and manage your team profile.</p>
        </div>
        <div className="heading-decoration"><Users size={30} /></div>
      </div>

      <form className="portal-form team-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <ShieldCheck size={22} />
          <div>
            <h2>Team information</h2>
            <p>Your team profile and registered members.</p>
          </div>
        </div>

        <label htmlFor="teamName">Team name *</label>
        <input id="teamName" value={teamName} onChange={(event) => setTeamName(event.target.value)} placeholder="Enter your team name" required />

        <label htmlFor="teamDescription">Team introduction</label>
        <textarea id="teamDescription" rows="4" value={teamDescription} onChange={(event) => setTeamDescription(event.target.value)} placeholder="Tell us about your team and its strengths..." />

        <div className="form-subheading">
          <h3>Clan members</h3>
          <span>Up to five in your team</span>
        </div>

        <div className="readonly-member">
          <strong>{user?.name || "Team leader"}</strong>
          <span>{user?.email || ""}</span>
          <small>{user?.isPreview ? "Local preview account · Team leader" : "Team leader"}</small>
        </div>

        <div className="teammate-list">
          {members.map((member, index) => {
            const memberNumber = String(index + 2).padStart(2, "0");
            return (
              <fieldset className="teammate-card" key={index}>
                <legend>Member {memberNumber}</legend>
                {members.length > 1 && (
                  <button className="remove-member" type="button" onClick={() => removeMember(index)} aria-label={`Remove member ${memberNumber}`}>
                    <Trash2 size={14} /> Remove
                  </button>
                )}
                <label htmlFor={`memberName-${index}`}>Member name *</label>
                <input id={`memberName-${index}`} value={member.name} onChange={(event) => updateMember(index, "name", event.target.value)} placeholder="Teammate's full name" required />
                <label htmlFor={`memberEmail-${index}`}>Member email *</label>
                <input id={`memberEmail-${index}`} type="email" value={member.email} onChange={(event) => updateMember(index, "email", event.target.value)} placeholder="Teammate's email" required />
              </fieldset>
            );
          })}
        </div>

        {members.length + 1 < MAX_TEAM_SIZE && (
          <button className="add-member-button" type="button" onClick={addMember}>
            <Plus size={16} /> Add another member <span>{members.length + 1} / {MAX_TEAM_SIZE}</span>
          </button>
        )}
        {members.length + 1 === MAX_TEAM_SIZE && <p className="team-limit-note">Your team has reached the five-member limit.</p>}

        {message && <div className="form-message" role="status">{message}</div>}
        <button className="portal-primary-button" type="submit"><Save size={17} /> Save team profile</button>
      </form>
    </div>
  );
}

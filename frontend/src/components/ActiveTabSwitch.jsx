import { useChatStore } from "../store/useChatStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return (
    <div className="tabs tabs-boxed bg-transparent p-2 m-2">
      <button
        onClick={() => setActiveTab("chats")}
        className={`tab ${
          activeTab === "chats" ? "bg-fiery_terracotta/20 text-fiery_terracotta" : "text-fiery_terracotta"
        }`}
      >
        Chats
      </button>

      <button
        onClick={() => setActiveTab("contacts")}
        className={`tab ${
          activeTab === "contacts" ? "bg-fiery_terracotta/20 text-fiery_terracotta" : "text-fiery_terracotta"
        }`}
      >
        Contacts
      </button>
    </div>
  );
}
export default ActiveTabSwitch;
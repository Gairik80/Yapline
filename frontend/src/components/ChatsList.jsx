import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";
import { useAuthStore } from "../store/useAuthStore";

function ChatsList() {
  const { getMyChatPartners, chats, isUsersLoading, selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;
  if (chats.length === 0) return <NoChatsFound />;

    return (
    <>
      {chats.map((chat) => (
        <div
          key={chat._id}
          className={`p-4 rounded-lg cursor-pointer border-l-4 transition-all duration-200 ${
            selectedUser?._id === chat._id
            ? " translate-x-4 -mr-2 rounded-r-none bg-[#151a1e] border-fiery_terracotta"
            : " bg-gunmetal/10 border-2 border-ivory/10 hover:bg-ivory/5"
          }`}
          onClick={() => setSelectedUser(chat)}
        >
          <div className="flex items-center gap-3">
            <div className={`avatar ${onlineUsers.includes(chat._id) ? "online" : "offline"}`}>
              <div className="size-12 rounded-full">
                <img src={chat.profilepicture || "/avatar.png"} alt={chat.username} />
              </div>
            </div>
            <h4 className="text-ivory font-medium truncate">{chat.username}</h4>
          </div>
        </div>
      ))}
    </>
  );
}
export default ChatsList;
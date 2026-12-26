import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import { useAuthStore } from "../store/useAuthStore";

function ContactList() {
  const { getAllContacts, allContacts, setSelectedUser, selectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;

  return (
    <>
      {allContacts.map((contact) => (
        <div
          key={contact._id}
          className={`p-4 rounded-lg cursor-pointer border-l-4 transition-all duration-200 ${
            selectedUser?._id === contact._id
            ? " ml-4 -mr-4 rounded-r-none bg-[#151a1e] border-fiery_terracotta"
            : " bg-gunmetal/10 border-2 border-ivory/10 hover:bg-ivory/5"
          }`}
          onClick={() => setSelectedUser(contact)}
        >
          <div className="flex items-center gap-3">
            <div className={`avatar ${onlineUsers.includes(contact._id) ? "online" : "offline"}`}>
              <div className="size-12 rounded-full">
                <img src={contact.profilepicture || "/avatar.png"} alt={contact.username} />
              </div>
            </div>
            <h4 className="text-ivory font-medium truncate">{contact.username}</h4>
          </div>
        </div>
      ))}
    </>
  );
}
export default ContactList;
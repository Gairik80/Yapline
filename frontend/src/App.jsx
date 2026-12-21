import { Route, Routes } from "react-router";
import ChatPage from "./pages/ChatPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import { useAuthStore } from "./store/useAuthStore";

function App() {
  const { authUser, login, isLoggedIn } = useAuthStore();

  console.log("auth user:", authUser);
  console.log("isLoggedIn:", isLoggedIn);

  return (
    /* DECORATORS - UNIVERSE */
    <div className="min-h-screen bg-slate-950 relative flex items-center justify-center p-4 overflow-hidden">
    {/* DECORATORS - UNIVERSE (TEAL + RED) */}

      {/* 1. DEEP SPACE GRADIENT */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#115e59_0%,#042f2e_35%,#020617_75%)]" />

      {/* 2. SLOW SPINNING GALAXY SWIRL */}
      <div className="absolute top-1/2 left-1/2 size-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl bg-[conic-gradient(from_0deg,transparent,#2dd4bf_15%,transparent_30%,#ef4444_50%,transparent_65%,#14b8a6_85%,transparent)] animate-[spin_120s_linear_infinite]" />

      {/* 3. NEBULA CLOUDS */}
      <div className="absolute -top-20 -left-20 size-[32rem] rounded-full bg-red-500 opacity-25 blur-[120px] mix-blend-screen animate-pulse" />
      <div className="absolute -bottom-32 -right-20 size-[36rem] rounded-full bg-teal-500 opacity-25 blur-[130px] mix-blend-screen animate-pulse" />
      <div className="absolute top-1/3 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-red-700 opacity-30 blur-[110px] mix-blend-screen" />
      <div className="absolute top-10 right-10 size-72 rounded-full bg-teal-400 opacity-20 blur-[100px] mix-blend-screen animate-pulse" />
      <div className="absolute bottom-10 left-10 size-80 rounded-full bg-red-600 opacity-20 blur-[110px] mix-blend-screen" />

      {/* 4. STARFIELD: each div is one tiny dot that casts many star-shaped shadows */}
      <div className="absolute top-0 left-0 size-px rounded-full bg-white shadow-[4vw_8vh_#fff,11vw_52vh_#fff,17vw_23vh_#fff,23vw_71vh_#fff,29vw_12vh_#fff,34vw_44vh_#fff,41vw_88vh_#fff,47vw_31vh_#fff,53vw_64vh_#fff,59vw_7vh_#fff,64vw_49vh_#fff,71vw_82vh_#fff,77vw_18vh_#fff,83vw_58vh_#fff,89vw_35vh_#fff,94vw_76vh_#fff,97vw_5vh_#fff,8vw_91vh_#fff,38vw_97vh_#fff,68vw_27vh_#fff]" />
      <div className="absolute top-0 left-0 size-0.5 rounded-full bg-teal-200 shadow-[7vw_30vh_#99f6e4,15vw_80vh_#99f6e4,26vw_5vh_#99f6e4,37vw_60vh_#99f6e4,49vw_16vh_#99f6e4,57vw_92vh_#99f6e4,66vw_40vh_#99f6e4,74vw_68vh_#99f6e4,86vw_9vh_#99f6e4,92vw_47vh_#99f6e4] animate-pulse" />
      <div className="absolute top-0 left-0 size-[3px] rounded-full bg-red-200 shadow-[13vw_15vh_#fecaca,32vw_38vh_#fecaca,45vw_75vh_#fecaca,61vw_21vh_#fecaca,79vw_53vh_#fecaca,91vw_86vh_#fecaca] animate-pulse" />

      {/* 5. HORIZON GLOW */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-red-600/30 via-teal-900/10 to-transparent" />
      <div className="absolute bottom-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_60px_12px_rgba(239,68,68,0.6)]" />

      {/* 6. SUBTLE GRID OVERLAY (kept from your original) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:14px_24px]" />

      {/* 7. VIGNETTE */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.7)_100%)]" />

      {/* CONTENT: sits above every decoration */}
      <div className="relative z-10 w-full flex items-center justify-center">
    
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>

        <button onClick={login} className="z-10">
          login
        </button>
        
      </div>
    </div>
  );
}
export default App;
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full [background:linear-gradient(45deg,gunmetal,#44494d_50%,gunmetal)_padding-box,conic-gradient(from_var(--border-angle),rgb(246_247_235/0.2)_80%,#e94f37_86%,#f6f7eb_90%,#e94f37_94%,rgb(246_247_235/0.2))_border-box] rounded-2xl border border-transparent animate-border flex overflow-hidden">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;
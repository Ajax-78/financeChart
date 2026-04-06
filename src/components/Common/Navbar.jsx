const Navbar = () => {
  return (
    <nav className="
      w-full 
      bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 
      border-b 
      shadow-md 
      px-6 py-3 
      flex items-center justify-between
    ">
      
     
      <h1 className="text-xl font-semibold text-white tracking-wide">
        Dashboard
      </h1>

     
      <div className="flex items-center gap-4">
        
        
        <button className="
          bg-white/20 
          text-white 
          px-3 py-1.5 
          rounded-lg 
          text-sm 
          hover:bg-white/30 
          transition
        ">
          Login
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
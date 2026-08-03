import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";
import { LogOut } from "lucide-react";

import MainLayout from "../components/layout/MainLayout";
import { AuthContext } from "../context/AuthContext";


function Settings() {

  const navigate = useNavigate();

  const {
    user,
    setUser,
    logout
  } = useContext(AuthContext);
  const [username, setUsername] = useState(
    user?.username || ""
  );
  const [usernameMsg, setUsernameMsg] = useState({
    text: "",
    type: ""
  });
  const [loadingUsername, setLoadingUsername] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState({
    text: "",
    type: ""
  });
  const [loadingPassword, setLoadingPassword] = useState(false);
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  // Update Username
  const handleUsernameUpdate = async () => {
    if (!username.trim()) {
      setUsernameMsg({
        text: "Username cannot be empty",
        type: "error"
      });
      return;
    }
    try {
      setLoadingUsername(true);
      setUsernameMsg({
        text: "",
        type: ""
      });
      const res = await api.put(
  "/auth/update-username",
  {
    username
  }
);    const updatedUser = {

        ...user,

        username: res.data.username

      };
     localStorage.setItem(
       "user",
       JSON.stringify(updatedUser)
     );
      setUser(updatedUser);
      setUsername(
        res.data.username
      );




      setUsernameMsg({

        text: "Username updated successfully",

        type: "success"

      });



    } catch (error) {


      setUsernameMsg({

        text:
          error.response?.data?.message ||
          "Failed to update username",

        type: "error"

      });



    } finally {

      setLoadingUsername(false);

    }


  };









  // Update Password


  const handlePasswordUpdate = async () => {



    if (!currentPassword || !newPassword) {


      setPasswordMsg({

        text: "Please fill all fields",

        type: "error"

      });


      return;

    }





    try {


      setLoadingPassword(true);


      setPasswordMsg({

        text: "",

        type: ""

      });
      await api.put(
  "/auth/update-password",
  {
    currentPassword,
    newPassword
  }
);
      setCurrentPassword("");

      setNewPassword("");




      setPasswordMsg({

        text: "Password updated successfully",

        type: "success"

      });






    } catch(error) {



      setPasswordMsg({

        text:
          error.response?.data?.message ||
          "Failed to update password",

        type: "error"

      });



    } finally {


      setLoadingPassword(false);


    }


  };








  return (

    <MainLayout>


      <div className="max-w-2xl mx-auto px-6 py-10">





        {/* Profile */}

        <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6 mb-6">


          <h2 className="text-xl font-semibold mb-5">

            Profile

          </h2>



          <label className="block text-sm text-slate-400 mb-2">

            Username

          </label>



          <input

            type="text"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"

          />




          <button

            onClick={handleUsernameUpdate}

            disabled={loadingUsername}

            className="mt-4 rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-700 disabled:opacity-50"

          >

            {
              loadingUsername
              ? "Updating..."
              : "Update Username"
            }


          </button>





          {
            usernameMsg.text && (

              <p
                className={`mt-3 ${
                  usernameMsg.type === "success"
                  ? "text-green-400"
                  : "text-red-400"
                }`}
              >

                {usernameMsg.text}

              </p>

            )
          }




        </div>









        {/* Password */}



        <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6 mb-6">



          <h2 className="text-xl font-semibold mb-5">

            Change Password

          </h2>





          <input

            type="password"

            placeholder="Current Password"

            value={currentPassword}

            onChange={(e)=>setCurrentPassword(e.target.value)}

            className="w-full mb-4 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white"

          />






          <input

            type="password"

            placeholder="New Password"

            value={newPassword}

            onChange={(e)=>setNewPassword(e.target.value)}

            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white"

          />





          <button

            onClick={handlePasswordUpdate}

            disabled={loadingPassword}

            className="mt-4 rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-700 disabled:opacity-50"

          >

            {
              loadingPassword
              ? "Updating..."
              : "Update Password"
            }


          </button>






          {
            passwordMsg.text && (

              <p

                className={`mt-3 ${
                  passwordMsg.type === "success"
                  ? "text-green-400"
                  : "text-red-400"
                }`}

              >

                {passwordMsg.text}

              </p>

            )
          }





        </div>









        {/* Logout */}



        <div className="bg-[#0b1120] border border-red-500/20 rounded-2xl p-6">


          <h2 className="text-xl font-semibold text-red-400 mb-5">

            Account

          </h2>





          <button

            onClick={handleLogout}

            className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 hover:bg-red-700"

          >

            <LogOut size={18}/>

            Logout


          </button>



        </div>




      </div>


    </MainLayout>

  );

}


export default Settings;
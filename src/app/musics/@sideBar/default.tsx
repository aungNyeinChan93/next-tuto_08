import React from "react";
import { Music } from "lucide-react";
import { ListMusic } from "lucide-react";
import { BoomBox } from "lucide-react";
import { Drum } from "lucide-react";

const SideBarPage = async () => {
  return (
    <React.Fragment>
      <aside className="w-64 flex flex-col justify-between bg-slate-600 p-4 text-slate-50 h-1/1">
        <section>
          <nav>
            <p className="text-2xl font-semibold text-center p-2 ">Menu</p>
            <ul>
              <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
                <span>
                  <Music size={16} />
                </span>
                <span className="text-base ms-4 ">Music</span>
              </li>
              <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
                <span>
                  <ListMusic size={16} />
                </span>
                <span className="text-base ms-4 ">Palylists</span>
              </li>
              <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
                <span>
                  <BoomBox size={16} />
                </span>
                <span className="text-base ms-4 ">BoomBox</span>
              </li>
              <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
                <span>
                  <Drum size={16} />
                </span>
                <span className="text-base ms-4 ">Drum</span>
              </li>
            </ul>
          </nav>
        </section>
        <section>
          <ul>
            <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
              <span>icon</span>Palylist
            </li>
            <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
              <span>icon</span>Palylist
            </li>
            <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
              <span>icon</span>Palylist
            </li>
            <li className="p-2 gap-3 hover:bg-slate-400 rounded-md flex justify-start items-center">
              <span>icon</span>Palylist
            </li>
          </ul>
        </section>
      </aside>
    </React.Fragment>
  );
};

export default SideBarPage;

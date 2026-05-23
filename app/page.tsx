import {MainApplication} from "../components/MainApplication"
export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full  justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full  flex-col items-center justify-between  bg-slate-900 dark:bg-black sm:items-start">
      <MainApplication/>
      </main>
    </div>
  );
}

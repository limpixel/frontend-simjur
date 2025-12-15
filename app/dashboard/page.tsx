import { Group } from "@visx/group";
import Example from "../component/charts/group-chart";
import '../globals.css'
import PieChart from "../component/dashboard-component/pieChart";
export default function DashboardPage() {
    return (
        <div className="text-black">
            <div className="mb-8">
                <h1 className="orbitos text-2xl font-bold mb-4">Hello World</h1>
            </div>

            <div className="flex justify-between items-center gap-x-4">
                <div className="flex flex-col border-[0.5px] border-black rounded-xl py-4 pl-6 pt-4 pb-8 pr-16">
                    <h1 className="text-2xl text-light text-black mb-4">Total Anggaran</h1>
                    <p> Rp. 300,000,000</p>
                </div>

                <div className="flex flex-col border-[0.5px] border-black rounded-xl py-4 pl-6 pt-4 pb-8 pr-16">
                    <h1 className="text-2xl text-light text-black mb-4">Total Anggaran</h1>
                    <p> Rp. 300,000,000</p>
                </div>

                <div className="flex flex-col border-[0.5px] border-black rounded-xl py-4 pl-6 pt-4 pb-8 pr-16">
                    <h1 className="text-2xl text-light text-black mb-4">Total Anggaran</h1>
                    <p> Rp. 300,000,000</p>
                </div>
                
            </div>

            <div className="flex gap-4 px-4 py-6 items-center border-[0.5px] border-black rounded my-2 ">
                <PieChart width={490} height={400} />
                <PieChart width={490} height={400} />
            </div>
            <Example margin={{ top:40, right: 10, bottom:40, left:10}} width={1040} height={500} />
            
        </div>
    );
}
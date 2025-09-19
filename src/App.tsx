function LeftBar() {
    return (
        <div className="md:w-1/6 border border-dashed">
            LeftBar
            <div className="p-4">
                Left Widget
            </div>
        </div>
    );
}

function RightBar() {
    return (
        <div className="md:w-1/6 border border-dashed flex flex-col">
            RightBar
            <div className="p-4">
             Right Widget                
            </div>
            <div className="grow"/>
                
            <div>
                Right Footer
            </div>
        </div>
    );
}

function Center() {
    return (
        <div className="md:w-4/6 border border-dashed overflow-y-auto h-full">
           <div className="h-1000">
            Center
           </div>
           <div className="">
            Center 2
           </div>
        </div>
    )
}

export default function App() {
    return (
        <div id="root" className="flex flex-col h-screen">
            <div className="border border-dashed h-1/20">
                Navbar
            </div>
            <div className="flex flex-col md:flex-row h-19/20">
                <LeftBar />
                <Center />
                <RightBar />
            </div>
        </div>
    );
}

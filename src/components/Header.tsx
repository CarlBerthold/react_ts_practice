export default function Header() {

    const title: string = window.location.hostname || "no title";

    
    return (
        <header>
            <div>
                <h1>{title}</h1>
                <nav>
                    <li>countdown</li>
                    <li>Date</li>
                    <li>Time</li>
                    <li>Goal</li>
                    <span>end</span>
                    <input type="text" placeholder="input something" />
                </nav>
            </div>
        </header>
    );
}



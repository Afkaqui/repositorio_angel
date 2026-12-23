import ViewCounter from "@/components/ViewCounter";

export default function Footer() {
    return (
        <footer className="footer">
            <span>© {new Date().getFullYear()} Angel Francisco Kaqui Aquino</span>
            <ViewCounter />
        </footer>
    );
}

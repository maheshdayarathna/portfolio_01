import { ArrowUp } from "lucide-react"

export const Footer = () => {
    return (
        <footer >
            <p className="text-sm text-muted-foreground ">
                &copy; {new Date().getFullYear()} 
            </p>
            
        </footer>

    )
}
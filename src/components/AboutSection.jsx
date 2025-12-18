import { Briefcase, Code, User } from "lucide-react"

export const AboutSection = () => {
    return(
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center"> 
                    About 
                    <span className="text-primary">
                        Me
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold"> Passionate Web Developer & Tech Creator</h3>
                        <p className="text-foreground/70 leading-relaxed">
                            I take pride in delivering clean, efficient, 
                            and creative designs that combine functionality with strong visual appeal. 
                            With a focus on quality and continuous improvement, 
                            I strive to bring value to every project I undertake.
                        </p>

                        <p className="text-foreground/70 leading-relaxed"> 
                            I specialize in creating responsive web applications using modern technologies 
                            like React, Tailwind CSS, and Node.js. My approach focuses on writing clean, 
                            maintainable code while ensuring excellent user experiences across all devices.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button text-center">
                                Get In Touch
                            </a>

                            <a 
                            href="/MaheshDayarathna-CV.pdf" 
                            download={"MaheshDayarathna -CV.pdf"} 
                            className="px-6 py-2 rounded-full border border-primary text-primary 
                                        bg-transparent
                                        hover:bg-primary 
                                        hover:text-white
                                        transform
                                        hover:scale-105
                                        active:scale-95
                                        transition-all duration-300 text-center">
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-card ">
                                    <Code className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Web Development</h4>
                                    <p className="text-muted-foreground">
                                        I specialize in developing scalable applications with modern technologies such
                                        as React.js, Node.js, Java, and MySQL.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                             <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10 ">
                                    <User className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> UI/UX Development</h4>
                                    <p className="text-muted-foreground">
                                        I specialize in developing scalable applications with modern technologies such
                                        as React.js, Node.js, Java, and MySQL.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                             <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-card ">
                                    <Briefcase className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Project Management </h4> 
                                    <p className="text-muted-foreground">
                                        I specialize in developing scalable applications with modern technologies such
                                        as React.js, Node.js, Java, and MySQL.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}
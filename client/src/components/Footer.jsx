import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";

function Footer() {
    const newDate = new Date();
    const year = newDate.getFullYear();

    return (
        <footer className="relative left-0 bottom-0 w-full h-auto py-5 flex flex-col sm:flex-row items-center justify-between sm:px-20 px-5 text-white bg-gray-800">
            {/* Copyright Section */}
            <section className="text-lg text-center sm:text-left mb-3 sm:mb-0 w-full sm:w-auto">
                Copyright {year} | All rights reserved
            </section>

            {/* Social Icons */}
            <section className="flex items-center justify-center gap-5 text-2xl w-full sm:w-auto">
                <a href="#" className="hover:text-yellow-500 transition-all ease-in-out duration-300">
                    <BsFacebook />
                </a>
                <a href="#" className="hover:text-yellow-500 transition-all ease-in-out duration-300">
                    <BsInstagram />
                </a>
                <a href="#" className="hover:text-yellow-500 transition-all ease-in-out duration-300">
                    <BsLinkedin />
                </a>
                <a href="#" className="hover:text-yellow-500 transition-all ease-in-out duration-300">
                    <BsTwitter />
                </a>
            </section>
        </footer>
    );
}

export default Footer;

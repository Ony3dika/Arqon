import { CgArrowLongRight } from "react-icons/cg";

const Contact = () => {
  return (
    <main
      id="contact"
      className="relative isolate flex flex-col items-center justify-center px-3 py-10"
    >
      <div className="major-mono line absolute top-1/2 left-1/2 -z-1 -translate-x-1/2 -translate-y-1/2 text-6xl opacity-20 lg:text-9xl">
        ARqon
      </div>
      <p className="major-mono line text-center text-xl lg:text-3xl">
        Let's build <br /> something that lasts
      </p>

      <p className="line my-10 text-center lg:w-1/3 lg:text-2xl">
        We're currently accepting new residential and commercial commissions for
        2026. Every engagement begins with a conversation.
      </p>

      <button className="text-background hover:bg-primary/80 group flex cursor-pointer items-center justify-center gap-2 bg-black px-10 py-5 text-sm uppercase transition-all duration-200 ease-in-out hover:gap-10 hover:text-black">
        Start a conversation
        <CgArrowLongRight className="size-4" />
      </button>
    </main>
  );
};

export default Contact;

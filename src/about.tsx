const Standard = () => {
  return (
    <main
      id="about"
      className="standard text-background isolate my-10 flex min-h-[80vh] flex-col items-center justify-center px-3 py-10 lg:my-20"
    >
      <h1 className="major-mono line text-center text-3xl mix-blend-exclusion lg:text-9xl">
        ARqon
      </h1>

      <div className="inset bg-background/30 my-5 h-[0.5px] w-full" />

      <div className="p-5 text-center text-base backdrop-blur-[1px] lg:w-3/5 lg:text-xl">
        <p className="line">
          We hold ourselves to a standard that our clients may never consciously
          notice, but will always feel.
        </p>

        <p className="line my-5">
          The best architecture is invisible in the best sense: it does not
          announce itself but rather recedes into the background of a life well
          lived. We design spaces that support the people inside them. This
          demands restraint, intelligence, and a profound respect for the
          ordinary moments architecture frames every single day.
        </p>

        <a href="#" className="line contact-link relative inline-block">
          More about <span className="major-mono">ARqon</span>
        </a>
      </div>
    </main>
  );
};

export default Standard;

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-background py-20"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-primary bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <span className="text-4xl font-bold text-white">T</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
            Tawfik Tarek
          </h1>
          <p className="text-xl text-primary mb-6">Full Stack Developer</p>
          <p className="text-lg text-text leading-relaxed max-w-2xl mx-auto">
            Passionate about creating beautiful and functional web applications.
            I love turning ideas into reality through code. With expertise in
            modern web technologies, I build scalable and user-friendly
            solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

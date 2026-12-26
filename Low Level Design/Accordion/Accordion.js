const Accordion = ({ title, desc, isOpen, setIsOpen }) => {
  return (
    <div className="accordion-container">
      <div className="title" onClick={() => setIsOpen((prev) => !prev)}>
        <div>{title} </div>
        <div>{isOpen ? "▲" : "▼"}</div>
      </div>
      {isOpen && <div className="desc">{desc}</div>}
    </div>
  );
};

export default Accordion;

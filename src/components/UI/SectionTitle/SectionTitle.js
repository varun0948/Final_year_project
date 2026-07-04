import "./SectionTitle.css";

function SectionTitle(props) {
  return (
    <div className="section-title">

      {props.subtitle && (
        <span className="section-subtitle">
          {props.subtitle}
        </span>
      )}

      <h2>{props.title}</h2>

      {props.description && (
        <p>{props.description}</p>
      )}

    </div>
  );
}

export default SectionTitle;
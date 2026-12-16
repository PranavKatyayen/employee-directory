// Presentational component: shows one employee. It receives all data
// through props and holds no state of its own, so it can be reused anywhere.

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function EmployeeCard({ employee }) {
  const { id, name, designation, department, email, image } = employee;

  return (
    <article className="employee-card">
      <div className="employee-card__header">
        {image ? (
          <img className="avatar" src={image} alt={`${name} profile`} />
        ) : (
          <div className="avatar avatar--initials" aria-hidden="true">
            {getInitials(name)}
          </div>
        )}
        <span className={`badge badge--${department.toLowerCase()}`}>
          {department}
        </span>
      </div>

      <h3 className="employee-card__name">{name}</h3>
      <p className="employee-card__designation">{designation}</p>

      <dl className="employee-card__details">
        <div>
          <dt>ID</dt>
          <dd>{id}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default EmployeeCard;

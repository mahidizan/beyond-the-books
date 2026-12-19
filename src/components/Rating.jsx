function Rating({ rating, setRating }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= rating ? "star filled" : "star"}
          onClick={() => setRating(star)}
          aria-label={`${star} out of 5 stars`}
        >
          {star <= rating ? "★" : "☆"}
        </button>
      ))}

      <span>{rating}/5</span>
    </div>
  );
}

export default Rating;

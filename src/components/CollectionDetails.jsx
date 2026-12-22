const formatWeights = (weights) => {
  const filled = (weights || []).filter(Boolean);
  return filled.length ? `${filled.join(" + ")} kg` : "–";
};

// L'API renvoie par exemple ["5 kg"] ou ["7 kg available"]
const formatExcess = (weightExcess) =>
  String(weightExcess).replace("available", "disponibles");

const CollectionDetails = ({ collection }) => {
  return (
    <>
      <p className="date">{collection.date}</p>
      <p className="price">{collection.price} €</p>
      <dl className="details">
        <div>
          <dt>Excédent</dt>
          <dd>{formatExcess(collection.weightExcess)}</dd>
        </div>
        <div>
          <dt>Bagages YBag</dt>
          <dd>{collection.yBags}</dd>
        </div>
        <div>
          <dt>Poids YBag</dt>
          <dd>{formatWeights(collection.weight)}</dd>
        </div>
        <div>
          <dt>Bagages JBag</dt>
          <dd>{collection.jBags}</dd>
        </div>
        <div>
          <dt>Poids JBag</dt>
          <dd>{formatWeights(collection.freeAllowance)}</dd>
        </div>
      </dl>
    </>
  );
};

export default CollectionDetails;

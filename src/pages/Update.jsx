import { useParams } from "react-router-dom";
import { useState } from "react";
import { Navigate /*useNavigate*/ } from "react-router-dom";
// import { useForm } from "react-hook-form";

import axios from "axios";

const Update = ({ token, weight, freeAllowance, /*userType,*/ url }) => {
  function refreshPage() {
    window.location.reload(false);
  }
  // Recupération du params pour l'utiliser dans la requête est récupérer les dernières informations à jour de l'offre
  const { id } = useParams();
  // const { reset } = useForm();
  // console.warn("props", props);

  // console.warn("props", props);
  const [isLoading, setIsLoading] = useState(false);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [e, setE] = useState("");
  const [f, setF] = useState("");
  const [g, setG] = useState("");
  const [h, setH] = useState("");
  const [i, setI] = useState("");
  const [j, setJ] = useState("");
  const [l, setL] = useState("");
  const [m, setM] = useState("");
  const [n, setN] = useState("");
  const [o, setO] = useState("");
  const [p, setP] = useState("");
  const [q, setQ] = useState("");
  const [r, setR] = useState("");
  const [s, setS] = useState("");
  const [t, setT] = useState("");
  const [u, setU] = useState("");

  // const navigate = useNavigate();

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      setIsLoading(true);

      const body = {
        weight: {
          a: a,
          b: b,
          c: c,
          d: d,
          e: e,
          f: f,
          g: g,
          h: h,
          i: i,
          j: j,
        },
        freeAllowance: {
          l: l,
          m: m,
          n: n,
          o: o,
          p: p,
          q: q,
          r: r,
          s: s,
          t: t,
          u: u,
        },
      };

      const { data } = await axios.put(`${url}/excess/update/${id}`, body, {
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
      });

      if (data._id) {
        setA("");
        setB("");
        setC("");
        setD("");
        setE("");
        setF("");
        setG("");
        setH("");
        setI("");
        setJ("");
        setL("");
        setM("");
        setN("");
        setO("");
        setP("");
        setQ("");
        setR("");
        setS("");
        setT("");
        setU("");

        // redirection vers la collection
        // navigate(`/collection/${data._id}`);

        // if (userType === "Admin") {
        //   navigate("/");
        // } else {
        //   navigate("/limited");
        // }
        refreshPage();
        // navigate(`/collection/${data._id}`);
      } else {
        alert("Une erreur est survenue, veuillez réessayer");
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Une erreur est survenue, veuillez réessayer"
      );
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return token ? (
    <div>
      <form
        onSubmit={handleSubmit}
        className="signup-form bags-form"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2>Modifier les poids</h2>

        <div className="bags-grid">
          <div>
            <h2>Franchise 23 kg</h2>
            <div>
              <label htmlFor="a">YBag 01</label>
              <input
                type="number"
                min="0"
                max="32"
                id="a"
                name="a"
                value={a}
                placeholder={weight[0]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setA(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="b">YBag 02</label>
              <input
                type="number"
                min="0"
                max="32"
                id="b"
                name="b"
                value={b}
                placeholder={weight[1]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setB(Number(value));
                  }
                }}
              />
            </div>
            <label htmlFor="c">YBag 03</label>
            <input
              type="number"
              min="0"
              max="32"
              id="c"
              name="c"
              value={c}
              placeholder={weight[2]}
              onChange={(event) => {
                const value = event.target.value;
                if (value) {
                  setC(Number(value));
                }
              }}
            />
            <div>
              <label htmlFor="d">YBag 04</label>
              <input
                type="number"
                min="0"
                max="32"
                id="d"
                name="d"
                value={d}
                placeholder={weight[3]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setD(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="e">YBag 05</label>
              <input
                type="number"
                min="0"
                max="32"
                id="e"
                name="e"
                value={e}
                placeholder={weight[4]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setE(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="f">YBag 06</label>
              <input
                type="number"
                min="0"
                max="32"
                id="f"
                name="f"
                value={f}
                placeholder={weight[5]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setF(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="g">YBag 07</label>
              <input
                type="number"
                min="0"
                max="32"
                id="g"
                name="g"
                value={g}
                placeholder={weight[6]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setG(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="h">YBag 08</label>
              <input
                type="number"
                min="0"
                max="32"
                id="h"
                name="h"
                value={h}
                placeholder={weight[7]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setH(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="i">YBag 09</label>
              <input
                type="number"
                min="0"
                max="32"
                id="i"
                name="i"
                value={i}
                placeholder={weight[8]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setI(Number(value));
                  }
                }}
              />
            </div>
            <div>
              <label htmlFor="j">YBag 10</label>
              <input
                type="number"
                min="0"
                max="32"
                id="j"
                name="j"
                value={j}
                placeholder={weight[9]}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) {
                    setJ(Number(value));
                  }
                }}
              />
            </div>
          </div>
          <div>
            <h2>Franchise 32 kg</h2>

            <div>
              <label htmlFor="l">JBag 01</label>
              <input
                type="number"
                min="0"
                max="32"
                id="l"
                name="l"
                value={l}
                placeholder={freeAllowance[0]}
                onChange={(event) => {
                  const value = event.target.value;

                  setL(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="m">JBag 02</label>
              <input
                type="number"
                min="0"
                max="32"
                id="m"
                name="m"
                value={m}
                placeholder={freeAllowance[1]}
                onChange={(event) => {
                  const value = event.target.value;

                  setM(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="n">JBag 03</label>
              <input
                type="number"
                min="0"
                max="32"
                id="n"
                name="n"
                value={n}
                placeholder={freeAllowance[2]}
                onChange={(event) => {
                  const value = event.target.value;

                  setN(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="o">JBag 04</label>
              <input
                type="number"
                min="0"
                max="32"
                id="o"
                name="o"
                value={o}
                placeholder={freeAllowance[3]}
                onChange={(event) => {
                  const value = event.target.value;

                  setO(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="p">JBag 05</label>
              <input
                type="number"
                min="0"
                max="32"
                id="p"
                name="p"
                value={p}
                placeholder={freeAllowance[4]}
                onChange={(event) => {
                  const value = event.target.value;

                  setP(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="q">JBag 06</label>
              <input
                type="number"
                min="0"
                max="32"
                id="q"
                name="q"
                value={q}
                placeholder={freeAllowance[5]}
                onChange={(event) => {
                  const value = event.target.value;

                  setQ(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="r">JBag 07</label>
              <input
                type="number"
                min="0"
                max="32"
                id="r"
                name="r"
                value={r}
                placeholder={freeAllowance[6]}
                onChange={(event) => {
                  const value = event.target.value;

                  setR(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="s">JBag 08</label>
              <input
                type="number"
                min="0"
                max="32"
                id="s"
                name="s"
                value={s}
                placeholder={freeAllowance[7]}
                onChange={(event) => {
                  const value = event.target.value;

                  setS(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="t">JBag 09</label>
              <input
                type="number"
                min="0"
                max="32"
                id="t"
                name="t"
                value={t}
                placeholder={freeAllowance[8]}
                onChange={(event) => {
                  const value = event.target.value;

                  setT(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="u">JBag 10</label>
              <input
                type="number"
                min="0"
                max="32"
                id="u"
                name="u"
                value={u}
                placeholder={freeAllowance[9]}
                onChange={(event) => {
                  const value = event.target.value;

                  setU(Number(value));
                }}
              />
            </div>
          </div>
        </div>
        <div className="form-button-div">
          {isLoading ? (
            <main>
              <p>Chargement…</p>
            </main>
          ) : (
            <button type="submit" className="form-validation">
              Recalculer
            </button>
          )}
        </div>
      </form>
    </div>
  ) : (
    <Navigate to="/login" state={{ fromUpdate: true }} />
  );
};

export default Update;

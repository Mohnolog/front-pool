import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

const Create = ({ token, userType, url }) => {
  // function refreshPage() {
  //   window.location.reload(false);
  // }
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

  const navigate = useNavigate();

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

      const response = await axios.post(`${url}/excess/create`, body, {
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
      });

      if (response.data._id) {
        console.log(response.data._id);
        // if (userType === "Admin") {
        //   navigate("/");
        // } else {
        //   navigate("/limited");
        // }
        // refreshPage();
        navigate(`/collection/${response.data._id}`);
      } else {
        alert("Une erreur est survenue, veuillez réessayer");
      }
      setIsLoading(false);
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Une erreur est survenue, veuillez réessayer"
      );
      console.log(error.message);
    }
  };

  return token ? (
    <div
      className="wrapper"
      onClick={() => {
        if (userType === "Admin") {
          navigate("/");
        } else {
          navigate("/limited");
        }
      }}
    >
      <h2>Enter weight</h2>

      <form
        onSubmit={handleSubmit}
        className="signup-form"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div
          style={{
            display: "flex",
            // gap: "30px",
            // margin: "10px",
            width: "100%",
          }}
        >
          <div style={{ flex: "1" }}>
            <h2 style={{ fontWeight: "bold", marginBottom: "10px" }}>WEIGHT</h2>
            <div>
              <label htmlFor="a">YBag 1</label>
              <input
                type="number"
                id="a"
                name="a"
                value={a}
                placeholder="a"
                onChange={(event) => {
                  const value = event.target.value;
                  setA(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="b">YBag 2</label>
              <input
                type="number"
                id="b"
                name="b"
                value={b}
                placeholder="b"
                onChange={(event) => {
                  const value = event.target.value;
                  setB(Number(value));
                }}
              />
            </div>
            <label htmlFor="c">YBag 3</label>
            <input
              type="number"
              id="c"
              name="c"
              value={c}
              placeholder="c"
              onChange={(event) => {
                const value = event.target.value;
                setC(Number(value));
              }}
            />
            <div>
              <label htmlFor="d">YBag 4</label>
              <input
                type="number"
                id="d"
                name="d"
                value={d}
                placeholder="d"
                onChange={(event) => {
                  const value = event.target.value;
                  setD(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="e">YBag 5</label>
              <input
                type="number"
                id="e"
                name="e"
                value={e}
                placeholder="e"
                onChange={(event) => {
                  const value = event.target.value;
                  setE(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="f">YBag 6</label>
              <input
                type="number"
                id="f"
                name="f"
                value={f}
                placeholder="f"
                onChange={(event) => {
                  const value = event.target.value;
                  setF(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="g">YBag 7</label>
              <input
                type="number"
                id="g"
                name="g"
                value={g}
                placeholder="g"
                onChange={(event) => {
                  const value = event.target.value;
                  setG(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="h">YBag 8</label>
              <input
                type="number"
                id="h"
                name="h"
                value={h}
                placeholder="h"
                onChange={(event) => {
                  const value = event.target.value;
                  setH(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="i">YBag 9</label>
              <input
                type="number"
                id="i"
                name="i"
                value={i}
                placeholder="i"
                onChange={(event) => {
                  const value = event.target.value;
                  setI(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="j">YBag 10</label>
              <input
                type="number"
                id="j"
                name="j"
                value={j}
                placeholder="j"
                onChange={(event) => {
                  const value = event.target.value;
                  setJ(Number(value));
                }}
              />
            </div>
          </div>
          <div style={{ flex: "1" }}>
            <h2 style={{ fontWeight: "bold", marginBottom: "10px" }}>
              FREE ALLOWANCE
            </h2>

            <div>
              <label htmlFor="l">JBag 1</label>
              <input
                type="number"
                id="l"
                name="l"
                value={l}
                placeholder="l"
                onChange={(event) => {
                  const value = event.target.value;
                  setL(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="m">JBag 2</label>
              <input
                type="number"
                id="m"
                name="m"
                value={m}
                placeholder="m"
                onChange={(event) => {
                  const value = event.target.value;
                  setM(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="n">JBag 3</label>
              <input
                type="number"
                id="n"
                name="n"
                value={n}
                placeholder="n"
                onChange={(event) => {
                  const value = event.target.value;
                  setN(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="o">JBag 4</label>
              <input
                type="number"
                id="o"
                name="o"
                value={o}
                placeholder="o"
                onChange={(event) => {
                  const value = event.target.value;
                  setO(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="p">JBag 5</label>
              <input
                type="number"
                id="p"
                name="p"
                value={p}
                placeholder="p"
                onChange={(event) => {
                  const value = event.target.value;
                  setP(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="q">JBag 6</label>
              <input
                type="number"
                id="q"
                name="q"
                value={q}
                placeholder="q"
                onChange={(event) => {
                  const value = event.target.value;
                  setQ(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="r">JBag 7</label>
              <input
                type="number"
                id="r"
                name="r"
                value={r}
                placeholder="r"
                onChange={(event) => {
                  const value = event.target.value;
                  setR(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="s">JBag 8</label>
              <input
                type="number"
                id="s"
                name="s"
                value={s}
                placeholder="s"
                onChange={(event) => {
                  const value = event.target.value;
                  setS(Number(value));
                }}
              />
            </div>
            <div>
              <label htmlFor="t">JBag 9</label>
              <input
                type="number"
                id="t"
                name="t"
                value={t}
                placeholder="t"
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
                id="u"
                name="u"
                value={u}
                placeholder="u"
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
              <p>Loading...</p>
            </main>
          ) : (
            <button type="submit" className="form-validation">
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  ) : (
    <Navigate to="/login" />
  );
};

export default Create;

const Help = ({ isLoading }) => {
  return isLoading ? (
    <main>
      <p>Loading...</p>
    </main>
  ) : (
    <div>
      <p style={{ marginBottom: "20px" }}>
        Kindly note that this application is currently under development and is
        not yet ready for official use. It has been created to gather valuable
        feedback from professionals, which will be instrumental in refining and
        making it fully operational in the future. We appreciate your
        understanding and input.
      </p>
      <br />
      <hr />

      <p style={{ marginBottom: "20px", marginTop: "20px" }}>
        Before proceeding, please verify if a passenger with a 32kg allowance
        can allocate their spare weight to passengers with a 23kg allowance. If
        this condition is met, click on 'Create Pool' to access the excess
        weight calculation page. Enter the weight of bags to be checked in, from
        YBag 1 to YBag 10 (ranging from 1kg to 32kg). On the same page, if
        applicable, enter the weight of bags from JBag 1 to JBag 10 (also
        ranging from 1kg to 32kg). If JBags are available and weigh less than
        32kg, they can help reduce the excess weight for YBags. Once completed,
        click 'Submit' to view the relevant pricing details.
      </p>
      <br />
      <hr />
      <p style={{ marginTop: "20px" }}>
        To update the collection details, please click the link to access the
        "update" page. Once on the page, re-enter the displayed weight that you
        wish to modify, then click 'Submit'. After submitting, kindly review the
        updated pricing details.
      </p>
      <br />
      <hr />
    </div>
  );
};

export default Help;

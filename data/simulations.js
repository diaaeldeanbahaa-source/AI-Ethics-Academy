(function () {
  function validCount(value, minimum, maximum) {
    return Number.isSafeInteger(value) && value >= minimum && value <= maximum;
  }

  function bias(groupA, groupB, labelQuality) {
    if (
      !validCount(groupA, 10, 1000) ||
      !validCount(groupB, 10, 1000) ||
      !validCount(labelQuality, 0, 100)
    ) {
      return { valid: false };
    }

    var total = groupA + groupB,
      shareA = groupA / total,
      shareB = groupB / total,
      qualityPenalty = (100 - labelQuality) * 0.15,
      penaltyA = ((Math.max(groupA, groupB) - groupA) / total) * 40,
      penaltyB = ((Math.max(groupA, groupB) - groupB) / total) * 40;

    return {
      valid: true,
      total: total,
      shareA: shareA,
      shareB: shareB,
      representationGap: Math.abs(shareA - shareB) * 100,
      rateA: Math.round(
        Math.max(0, Math.min(100, 72 - penaltyA - qualityPenalty)),
      ),
      rateB: Math.round(
        Math.max(0, Math.min(100, 72 - penaltyB - qualityPenalty)),
      ),
    };
  }

  function fairness(groups) {
    if (!Array.isArray(groups) || groups.length !== 2) {
      return { valid: false };
    }

    var valid = groups.every(function (group) {
      return (
        group &&
        [group.tp, group.fn, group.fp, group.tn].every(function (count) {
          return validCount(count, 0, 1000000);
        }) &&
        group.tp + group.fn > 0 &&
        group.fp + group.tn > 0
      );
    });

    if (!valid) return { valid: false };

    var rates = groups.map(function (group) {
      var actualPositive = group.tp + group.fn,
        actualNegative = group.fp + group.tn,
        total = actualPositive + actualNegative;

      return {
        demographicParity: (group.tp + group.fp) / total,
        equalOpportunity: group.tp / actualPositive,
        falsePositiveRate: group.fp / actualNegative,
      };
    });

    return {
      valid: true,
      rates: rates,
      gaps: {
        demographicParity: Math.abs(
          rates[0].demographicParity - rates[1].demographicParity,
        ),
        equalOpportunity: Math.abs(
          rates[0].equalOpportunity - rates[1].equalOpportunity,
        ),
        falsePositiveRate: Math.abs(
          rates[0].falsePositiveRate - rates[1].falsePositiveRate,
        ),
      },
    };
  }

  function explainableScore(attendance, practice, support) {
    if (
      !validCount(attendance, 0, 100) ||
      !validCount(practice, 0, 8) ||
      !validCount(support, 0, 1)
    ) {
      return { valid: false };
    }

    var contributions = {
      attendance: attendance * 0.45,
      practice: practice * 5,
      support: support * 8,
    };

    return {
      valid: true,
      contributions: contributions,
      score: Math.max(
        0,
        Math.min(
          100,
          Math.round(
            contributions.attendance +
              contributions.practice +
              contributions.support,
          ),
        ),
      ),
    };
  }

  window.AEA_SIMULATIONS = {
    bias: bias,
    fairness: fairness,
    explainableScore: explainableScore,
  };
})();

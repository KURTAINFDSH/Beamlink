function generateLink() {
  const placeId = document.getElementById('placeId').value;
  if (!placeId) {
    alert('Please enter a valid Roblox Place ID');
    return;
  }

  const beamLink = `https://www.roblox.com/games/${placeId}`;
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <p>Generated Beam Link:</p>
    <a href="${beamLink}" target="_blank">${beamLink}</a>
  `;
}
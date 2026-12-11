<?php


namespace Admi;

/**
 * MaToken
 *
 * @Table(name="ma_token")
 * @Entity
 */
class MaToken
{
	public function getASClassName()
	{
		return 'Admi.MaToken';
	}
		
	/**
	 * @var string $token
	 *
	 * @Column(name="token", type="string", length=10, nullable=false)
	 * @Id
	 */
	public $token;

	/**
     * @var Zend_Date $fecha
     *
     * @Column(name="fecha", type="datetime", nullable=false)
     */
    public $fecha;

    /**
     * @var integer $cveUsu
     *
     * @Column(name="cve_usu", type="integer", nullable=false)
     * 
     */
    public $cveUsu;

	/**
	 * Set token
	 *
	 * @param string $token
	 */
	public function setToken($token)
	{
		$this->token = $token;
	}

	/**
	 * Get token
	 *
	 * @return string $token
	 */
	public function getToken()
	{
		return $this->token;
	}

	/**
	 * Set fecha
	 *
	 * @param Zend_Date $fecha
	 */
	public function setFecha($fecha)
	{
		$this->fecha = $fecha;
	}
	
	/**
	 * Get fecha
	 *
	 * @return Zend_Date $fecha
	 */
	public function getFecha()
	{
		return $this->fecha;
	}
	
	/**
	 * Set cveUsu
	 *
	 * @param integer $cveUsu
	 */
	public function setCveUsu($cveUsu)
	{
		$this->cveUsu = $cveUsu;
	}
	
	/**
	 * Get cveUsu
	 *
	 * @return integer $cveUsu
	 */
	public function getCveUsu()
	{
		return $this->cveUsu;
	}
	
}
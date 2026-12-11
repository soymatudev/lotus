<?php

namespace Admi;

/**
 * MaTienda
 *
 * @Table(name="ma_tienda")
 * @Entity
 */
class MaTienda
{
    public function getASClassName()
    {
        return 'db.iceBoss.MaTienda';
    }
	
	/** 
     * @var bigint $id
     *
     * @Column(name="id", type="bigint", nullable=false)
     * @Id
     */
    public $id;
    
    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=false)
     */
    public $cveAlm;

    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=true)
     */
    public $cveCte;       
    
    /**
     * @var string $cteEfectivo
     *
     * @Column(name="cte_efectivo", type="string", length=6, nullable=true)
     */
    public $cteEfectivo;
    
    /**
     * @var string $cteGenSoc
     *
     * @Column(name="cte_gen_soc", type="string", length=6, nullable=true)
     */
    public $cteGenSoc;
    
    /**
     * @var string $cveVen
     *
     * @Column(name="cve_ven", type="string", length=10, nullable=true)
     */
    public $cveVen;

    /**
     * @var integer $folio
     *
     * @Column(name="folio", type="integer", nullable=true)
     */
    public $folio;

    /**
     * @var string $preSocio
     *
     * @Column(name="pre_socio", type="string", length=1, nullable=true)
     */
    public $preSocio;

    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=2, nullable=true)
     */
    public $tipPre;

    /**
     * @var string $tipPreSoc
     *
     * @Column(name="tip_pre_soc", type="string", length=2, nullable=true)
     */
    public $tipPreSoc;   
        
    /**
     * @var string $tipPreCaj
     *
     * @Column(name="tip_pre_caj", type="string", length=3, nullable=true)
     */
    public $tipPreCaj;
    
    /**
     * @var string $tipPreCajSoc
     *
     * @Column(name="tip_pre_caj_soc", type="string", length=3, nullable=true)
     */
    public $tipPreCajSoc;
    
    /**
     * @var string $tipPreAbo
     *
     * @Column(name="tip_pre_abo", type="string", length=3, nullable=true)
     */
    public $tipPreAbo;
    
    /**
     * @var string $tipPreAboSoc
     *
     * @Column(name="tip_pre_abo_soc", type="string", length=3, nullable=true)
     */
    public $tipPreAboSoc;
    
    /**
     * @var string $supervisor
     *
     * @Column(name="supervisor", type="string", length=25, nullable=true)
     */
    public $supervisor;
    
     /**
     * @var integer $cantidad
     *
     * @Column(name="cantidad", type="integer", nullable=true)
     */
    public $cantidad;
    
     /**
     * @var integer $busqueda
     *
     * @Column(name="busqueda", type="integer", nullable=true)
     */
    public $busqueda;
    
    /**
     * @var string $redondeaCpa
     *
     * @Column(name="redondea_cpa", type="string", length=10, nullable=true)
     */
    public $redondeaCpa;
    
    /**
     * @var string $fqcyActPre
     *
     * @Column(name="fqcy_act_pre", type="string", length=20, nullable=true)
     */
    public $fqcyActPre;
    
    /**
     * @var Zend_Date $bloquea
     *
     * @Column(name="bloquea", type="datetime",  nullable=true)
     */
    public $bloquea;
    
    /**
     * @var string $dbSocios
     *
     * @Column(name="db_socios", type="string", length=20,  nullable=true)
     */
    public $dbSocios;

    /**
     * @var string $opcLogo
     *
     * @Column(name="opc_logo", type="string", length=1,  nullable=true)
     */
    public $opcLogo;

    /**
     * @var boolean $descri
     *
     * @Column(name="descri", type="boolean", nullable=true)
     */
    public $descri;
    
	/**
	 * @return the $descri
	 */
	public function getDescri() {
		return $this->descri;
	}

	/**
	 * @param boolean $descri
	 */
	public function setDescri($descri) {
		$this->descri = $descri;
	}

	/**
	 * @return the $opcLogo
	 */
	public function getOpcLogo() {
		return $this->opcLogo;
	}

	/**
	 * @param string $opcLogo
	 */
	public function setOpcLogo($opcLogo) {
		$this->opcLogo = $opcLogo;
	}

	/**
	 * @return the $id
	 */
	public function getId() {
		return $this->id;
	}

	/**
	 * @return the $cveAlm
	 */
	public function getCveAlm() {
		return $this->cveAlm;
	}

	/**
	 * @return the $cveCte
	 */
	public function getCveCte() {
		return $this->cveCte;
	}

	/**
	 * @return the $cteEfectivo
	 */
	public function getCteEfectivo() {
		return $this->cteEfectivo;
	}

	/**
	 * @return the $cteGenSoc
	 */
	public function getCteGenSoc() {
		return $this->cteGenSoc;
	}

	/**
	 * @return the $cveVen
	 */
	public function getCveVen() {
		return $this->cveVen;
	}

	/**
	 * @return the $folio
	 */
	public function getFolio() {
		return $this->folio;
	}

	/**
	 * @return the $preSocio
	 */
	public function getPreSocio() {
		return $this->preSocio;
	}

	/**
	 * @return the $tipPre
	 */
	public function getTipPre() {
		return $this->tipPre;
	}

	/**
	 * @return the $tipPreSoc
	 */
	public function getTipPreSoc() {
		return $this->tipPreSoc;
	}

	/**
	 * @return the $tipPreCaj
	 */
	public function getTipPreCaj() {
		return $this->tipPreCaj;
	}

	/**
	 * @return the $tipPreCajSoc
	 */
	public function getTipPreCajSoc() {
		return $this->tipPreCajSoc;
	}

	/**
	 * @return the $tipPreAbo
	 */
	public function getTipPreAbo() {
		return $this->tipPreAbo;
	}

	/**
	 * @return the $tipPreAboSoc
	 */
	public function getTipPreAboSoc() {
		return $this->tipPreAboSoc;
	}

	/**
	 * @return the $supervisor
	 */
	public function getSupervisor() {
		return $this->supervisor;
	}

	/**
	 * @return the $cantidad
	 */
	public function getCantidad() {
		return $this->cantidad;
	}

	/**
	 * @return the $busqueda
	 */
	public function getBusqueda() {
		return $this->busqueda;
	}

	/**
	 * @return the $redondeaCpa
	 */
	public function getRedondeaCpa() {
		return $this->redondeaCpa;
	}

	/**
	 * @return the $fqcyActPre
	 */
	public function getFqcyActPre() {
		return $this->fqcyActPre;
	}

	/**
	 * @return the $bloquea
	 */
	public function getBloquea() {
		return $this->bloquea;
	}

	/**
	 * @return the $dbSocios
	 */
	public function getDbSocios() {
		return $this->dbSocios;
	}
	
	/**
	 * @param \Admi\bigint $id
	 */
	public function setId($id) {
		$this->id = $id;
	}

	/**
	 * @param string $cveAlm
	 */
	public function setCveAlm($cveAlm) {
		$this->cveAlm = $cveAlm;
	}

	/**
	 * @param string $cveCte
	 */
	public function setCveCte($cveCte) {
		$this->cveCte = $cveCte;
	}

	/**
	 * @param string $cteEfectivo
	 */
	public function setCteEfectivo($cteEfectivo) {
		$this->cteEfectivo = $cteEfectivo;
	}

	/**
	 * @param string $cteGenSoc
	 */
	public function setCteGenSoc($cteGenSoc) {
		$this->cteGenSoc = $cteGenSoc;
	}

	/**
	 * @param string $cveVen
	 */
	public function setCveVen($cveVen) {
		$this->cveVen = $cveVen;
	}

	/**
	 * @param number $folio
	 */
	public function setFolio($folio) {
		$this->folio = $folio;
	}

	/**
	 * @param string $preSocio
	 */
	public function setPreSocio($preSocio) {
		$this->preSocio = $preSocio;
	}

	/**
	 * @param string $tipPre
	 */
	public function setTipPre($tipPre) {
		$this->tipPre = $tipPre;
	}

	/**
	 * @param string $tipPreSoc
	 */
	public function setTipPreSoc($tipPreSoc) {
		$this->tipPreSoc = $tipPreSoc;
	}

	/**
	 * @param string $tipPreCaj
	 */
	public function setTipPreCaj($tipPreCaj) {
		$this->tipPreCaj = $tipPreCaj;
	}

	/**
	 * @param string $tipPreCajSoc
	 */
	public function setTipPreCajSoc($tipPreCajSoc) {
		$this->tipPreCajSoc = $tipPreCajSoc;
	}

	/**
	 * @param string $tipPreAbo
	 */
	public function setTipPreAbo($tipPreAbo) {
		$this->tipPreAbo = $tipPreAbo;
	}

	/**
	 * @param string $tipPreAboSoc
	 */
	public function setTipPreAboSoc($tipPreAboSoc) {
		$this->tipPreAboSoc = $tipPreAboSoc;
	}

	/**
	 * @param string $supervisor
	 */
	public function setSupervisor($supervisor) {
		$this->supervisor = $supervisor;
	}

	/**
	 * @param number $cantidad
	 */
	public function setCantidad($cantidad) {
		$this->cantidad = $cantidad;
	}

	/**
	 * @param number $busqueda
	 */
	public function setBusqueda($busqueda) {
		$this->busqueda = $busqueda;
	}

	/**
	 * @param string $redondeaCpa
	 */
	public function setRedondeaCpa($redondeaCpa) {
		$this->redondeaCpa = $redondeaCpa;
	}

	/**
	 * @param string $fqcyActPre
	 */
	public function setFqcyActPre($fqcyActPre) {
		$this->fqcyActPre = $fqcyActPre;
	}

	/**
	 * @param \Admi\Zend_Date $bloquea
	 */
	public function setBloquea($bloquea) {
		$this->bloquea = $bloquea;
	} 

	/**
	 * @param string $dbSocios
	 */
	public function setDbSocios($dbSocios) {
		$this->dbSocios = $dbSocios;
	}
    
}